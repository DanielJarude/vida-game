/**
 * VIDA 43 · A TEMPORADA DO TÉCNICO, na tela: os cinco jogos (a linha do ano; o próximo com o plano, o intervalo com o
 * placar do primeiro tempo e as trocas que a época permite), o elenco com nome (os onze, o banco, a comissão), a torcida
 * ("fica, professor!" ou o grito de burro), a carreira (a escada e as regras da época), a mesa e os anos.
 */
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao, Subnav } from '../comum';
import { MES42 } from '../../motor/v42/comum42';
import { oClube } from '../../motor/dados/clubes';
import { paisDaCidade } from '../../motor/dados/lugares';
import {
  desenhoDe55, desenhosDaEpoca55, NOME_POSICAO43, NOME_TORCIDA_TEC43, chanceDoJogo43, contexto43, escadaDoTecnico43, onze43, planos43, regrasDoTecnico43, statusTorcidaTec43, tec43De, tecnicoAtivo43, trocas43, trocasDaEpoca43
} from '../../motor/v43/tecnico/tecnico43';
import type { Atleta43, Tec43 } from '../../motor/v43/tipos43';
import { Escada42, Grupo42, LinhaDoAno42, Livro42View, Medidor42, P42, cap42, type Agir } from '../v42/Comum42';
import { Mesa43, Placar43 } from './Comum43';
import { Arquibancada56, Prancheta56 } from '../v56/Desenhos56';

type Parte = 'temporada' | 'elenco' | 'torcida' | 'carreira' | 'mesa' | 'livro';

const FAIXAS = [
  { ate: 23, nome: 'o grito de burro', cor: 'var(--ruim)' },
  { ate: 41, nome: 'desconfiada', cor: 'var(--aviso, var(--ruim))' },
  { ate: 61, nome: 'paciente', cor: 'var(--tom)' },
  { ate: 79, nome: 'aprovado', cor: 'var(--acao)' },
  { ate: 100, nome: 'fica, professor!', cor: 'var(--bom)' }
];
const SOBRE_TORCIDA: Record<ReturnType<typeof statusTorcidaTec43>, string> = {
  fica: 'A arquibancada canta o seu nome e pede a renovação.',
  aprovado: 'A torcida gosta do que vê; uma derrota feia ainda incomoda.',
  paciente: 'Ainda não decidiram se você é a solução.',
  desconfiada: 'Cada substituição é vaiada antes de dar certo.',
  burro: 'O grito de "burro" vem da arquibancada inteira. A diretoria ouve.'
};
const CONTEXTO = { favorito: 'favorito', azarao: 'azarão', parelho: 'jogo parelho' };

function Temporada({ vida, agir, x }: { vida: Vida; agir: Agir; x: Tec43 }) {
  const prox = x.jogos.find(j => !j.feito);
  const n = trocasDaEpoca43(x.ano);
  const pontos = x.jogos.map(j => ({ id: j.id, mes: j.mes, titulo: j.titulo, peso: j.peso, feito: !!j.feito, bom: j.feito?.resultado === 'v', ruim: j.feito?.resultado === 'd', simulado: j.feito?.simulado, proximo: j === prox, rotulo: j.feito ? j.feito.placar.join('–') : j.meio ? `${j.meio.placar.join('–')}` : j.peso === 3 ? '★' : '' }));
  return (
    <div>
      <LinhaDoAno42 pontos={pontos} rotulo={`Os cinco jogos que decidem ${x.ano}`} />
      <p className="nota42">O resto da temporada o motor joga, mas estes cinco <b>decidem</b>: cada resultado entra direto na tabela (o jogo decisivo pesa como uma reta final inteira) e o mata-mata é a oitava de final da copa de verdade — perdeu, o time cai. Você escolhe o plano antes de a bola rolar e decide no intervalo, com o placar na frente. {n === 0 ? 'Na regra da época, não há substituição.' : `A regra da época: ${n} trocas por jogo.`}</p>
      <ol className="jogos42">
        {x.jogos.map(j => {
          const ctx = contexto43(j.dif);
          return (
            <li key={j.id} className={`jogos42__jogo${j === prox ? ' jogos42__jogo--proximo' : ''}${j.feito ? ' jogos42__jogo--feito' : ''}`}>
              <header>
                <span className="jogos42__mes">{MES42[j.mes - 1]}</span>
                <b>{j.titulo}</b>
                <span className="jogos42__tags">
                  {j.peso === 3 && <em>decisivo</em>}
                  <em>{j.casa ? 'em casa' : 'fora'}</em>
                  {!j.feito && <em>{CONTEXTO[ctx]}</em>}
                </span>
              </header>
              <p className="jogos42__contra">contra {oClube(j.adversario)}</p>
              {j.feito && (
                <>
                  <Placar43 nos={x.clube} eles={j.adversario} a={j.feito.placar[0]} b={j.feito.placar[1]} meio={`intervalo ${j.feito.intervalo.join('–')}${j.feito.simulado ? ' · sem você decidir' : ''}`} />
                  <p className="jogos42__feito">{j.feito.texto}</p>
                </>
              )}
              {j === prox && !j.meio && (
                <>
                  <span className="chance43">A chance de vencer, pela força dos dois: {chanceDoJogo43(j.dif)}%<s><i style={{ width: `${chanceDoJogo43(j.dif)}%` }} /></s></span>
                  <p className="nota42">O plano:</p>
                  <div className="jogos42__escolhas">
                    {planos43(x, j).map(o => (
                      <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'tecnico43', acao: 'plano', id: j.id, plano: o.id })}>
                        {o.rotulo}<small className="mesa42__efeito">{o.sobre}{o.encaixa && o.encaixa === ctx ? ' Combina com este jogo.' : ''}</small>
                      </BotaoAcao>
                    ))}
                  </div>
                </>
              )}
              {j === prox && j.meio && (
                <>
                  <Placar43 nos={x.clube} eles={j.adversario} a={j.meio.placar[0]} b={j.meio.placar[1]} meio="intervalo" />
                  <p className="jogos42__feito">{j.meio.texto} O que você diz no vestiário?</p>
                  <div className="jogos42__escolhas">
                    {trocas43(j).map(o => (
                      <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'tecnico43', acao: 'intervalo', id: j.id, troca: o.id })}>
                        {o.rotulo}<small className="mesa42__efeito">{o.sobre}</small>
                      </BotaoAcao>
                    ))}
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const comoPessoa = (a: Atleta43, capitao?: string) => ({ ...a, papel: `${a.posicao ? `${cap42(NOME_POSICAO43[a.posicao])}, ${a.idade} anos, bola ${a.forca}` : a.papel}${a.posicao && a.papel !== 'titular' && a.papel !== 'reserva' ? ` · ${a.papel}` : ''}${a.id === capitao ? ' · a braçadeira' : ''}`, traco: a.barrado !== undefined ? `${a.traco ? `${a.traco} · ` : ''}barrado` : a.traco });

function Elenco({ vida, agir, x }: { vida: Vida; agir: Agir; x: Tec43 }) {
  const onze = new Set(onze43(x, x.ano).map(a => a.id));
  const vivos = x.elenco.filter(a => a.saiu === undefined);
  const titulares = vivos.filter(a => onze.has(a.id));
  const banco = vivos.filter(a => !onze.has(a.id));
  const acoes = (a: Atleta43) => (
    <span className="acao elenco43__acoes">
      <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P42({ o: 'tecnico43', acao: 'elenco', elenco: 'conversar', alvo: a.id })}>Conversar</BotaoAcao>
      {a.papel === 'garoto da base'
        ? <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P42({ o: 'tecnico43', acao: 'elenco', elenco: 'promover', alvo: a.id })}>Subir de vez</BotaoAcao>
        : onze.has(a.id)
          ? <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P42({ o: 'tecnico43', acao: 'elenco', elenco: 'barrar', alvo: a.id })}>Barrar</BotaoAcao>
          : null}
      {!onze.has(a.id) && a.saiu === undefined && <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P42({ o: 'tecnico43', acao: 'elenco', elenco: 'escalar', alvo: a.id })}>Escalar</BotaoAcao>}
      {x.capitao !== a.id && (a.idade ?? 0) >= 24 && <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P42({ o: 'tecnico43', acao: 'elenco', elenco: 'capitao', alvo: a.id })}>Dar a braçadeira</BotaoAcao>}
    </span>
  );
  const p = tecnicoAtivo43(vida);
  return (
    <div>
      {p && <div className="esp42__barras"><span>O vestiário <b>{p.vestiario}</b><s><i style={{ width: `${p.vestiario}%` }} /></s></span></div>}
      <Prancheta56 desenho={desenhoDe55(x).id}
        onze={titulares.filter(a => a.posicao).map(a => ({ id: a.id, nome: a.nome, posicao: a.posicao!, capitao: a.id === x.capitao, escalado: x.escalados?.includes(a.id), garoto: a.papel === 'garoto da base' }))}
        barrados={vivos.filter(a => a.barrado === x.ano).map(a => a.nome)} banco={banco.filter(a => a.barrado !== x.ano).length} />
      <section className="esp42__bloco" data-desenho55>
        <h4>O desenho: {desenhoDe55(x).id}</h4>
        <p className="nota42">{desenhoDe55(x).sobre} Vale para os jogos que faltam. Escalar alguém do banco tira o mais fraco do mesmo setor.</p>
        <div className="jogos42__escolhas">
          {desenhosDaEpoca55(x.ano).filter(d => d.id !== desenhoDe55(x).id).map(d => (
            <BotaoAcao key={d.id} vida={vida} agir={agir} acao={P42({ o: 'tecnico43', acao: 'desenho', desenho: d.id })}>{d.id}<small className="mesa42__efeito">{d.sobre}</small></BotaoAcao>
          ))}
        </div>
      </section>
      <section className="esp42__bloco"><h4>Os onze</h4><Grupo42 grupo={titulares.map(a => comoPessoa(a, x.capitao))} acao={pp => acoes(x.elenco.find(a => a.id === pp.id)!)} /></section>
      <section className="esp42__bloco"><h4>O banco e a base</h4><Grupo42 grupo={[...banco, ...x.elenco.filter(a => a.saiu !== undefined)].map(a => comoPessoa(a, x.capitao))} acao={pp => acoes(x.elenco.find(a => a.id === pp.id)!)} /></section>
      <section className="esp42__bloco"><h4>A comissão e a diretoria</h4><Grupo42 grupo={x.staff} acao={pp => <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P42({ o: 'tecnico43', acao: 'elenco', elenco: 'conversar', alvo: pp.id })}>Conversar</BotaoAcao>} /></section>
      <div className="esp42__linha"><BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'tecnico43', acao: 'elenco', elenco: 'reuniao' })}>Reunir o grupo, sem a diretoria<small className="mesa42__efeito">Com o vestiário bom, une; com ele ruim, vira cobrança.</small></BotaoAcao></div>
    </div>
  );
}

function Torcida({ vida, agir, x }: { vida: Vida; agir: Agir; x: Tec43 }) {
  const st = statusTorcidaTec43(x.torcida);
  const atual = x.torcidas[x.clube];
  const outras = Object.entries(x.torcidas).filter(([k]) => k !== x.clube);
  return (
    <div>
      <Arquibancada56 status={st} gritos={atual?.gritos ?? 0} vaias={atual?.vaias ?? 0} />
      <Medidor42 valor={x.torcida} faixas={FAIXAS} rotulo={`Você e a torcida ${oClube(x.clube).replace(/^o /, 'do ')}`} legenda={`${cap42(NOME_TORCIDA_TEC43[st])}${/[!?]$/.test(NOME_TORCIDA_TEC43[st]) ? '' : '.'} ${SOBRE_TORCIDA[st]}`} />
      {atual && <p className="nota42">{atual.gritos ? `Gritaram o seu nome em ${atual.gritos} ${atual.gritos === 1 ? 'jogo' : 'jogos'}` : 'Ainda não gritaram o seu nome'}; {atual.vaias ? `vaiaram em ${atual.vaias}` : 'vaia, nenhuma'}.{atual.ultimo ? ` ${atual.ultimo.texto}` : ''}</p>}
      <div className="esp42__linha">
        <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'tecnico43', acao: 'torcida', torcida: 'coletiva' })}>Assumir os erros na coletiva<small className="mesa42__efeito">Defender os jogadores; a arquibancada repara.</small></BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'tecnico43', acao: 'torcida', torcida: 'dedicar' })}>Dedicar a vitória à torcida<small className="mesa42__efeito">Depois de uma vitória.</small></BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'tecnico43', acao: 'torcida', torcida: 'responder' })}>Ir até a grade, responder às vaias<small className="mesa42__efeito">Com liderança, vira respeito; sem, vira vídeo.</small></BotaoAcao>
      </div>
      {outras.length > 0 && (
        <section className="esp42__bloco">
          <h4>As torcidas dos clubes por onde passou</h4>
          <ul className="torcida42__memoria">{outras.map(([c, t]) => <li key={c}><b>{c}</b><span className="torcida42__st">{NOME_TORCIDA_TEC43[statusTorcidaTec43(t.relacao)]}</span>{t.ultimo && <small>{t.ultimo.texto}</small>}</li>)}</ul>
        </section>
      )}
    </div>
  );
}

export function Tecnico43({ vida, agir }: { vida: Vida; agir: Agir }) {
  const [parte, setParte] = useState<Parte>('temporada');
  const p = tecnicoAtivo43(vida);
  const x = p ? tec43De(vida) : undefined;
  if (!p || !x) return null;
  const abertos = (vida.c43?.mesa ?? []).filter(s => s.area === 'tecnico').length;
  const itens: { id: Parte; rotulo: string; conta?: number }[] = [
    { id: 'temporada', rotulo: `A temporada ${x.ano}`, conta: x.jogos.filter(j => !j.feito).length },
    { id: 'elenco', rotulo: 'O elenco' },
    { id: 'torcida', rotulo: 'A torcida' },
    { id: 'carreira', rotulo: 'A carreira' },
    { id: 'mesa', rotulo: 'A mesa', conta: abertos },
    { id: 'livro', rotulo: 'Os anos' }
  ];
  return (
    <section className="tec43" aria-labelledby="tec43-titulo">
      <h3 id="tec43-titulo" className="subtitulo">O banco · {x.clube}</h3>
      <Subnav rotulo="Partes da temporada do técnico" prefixo="tec43" itens={itens} atual={parte} aoMudar={setParte} />
      <div id="tec43-painel" role="tabpanel" aria-labelledby={`tec43-aba-${parte}`}>
        {parte === 'temporada' && <Temporada vida={vida} agir={agir} x={x} />}
        {parte === 'elenco' && <Elenco vida={vida} agir={agir} x={x} />}
        {parte === 'torcida' && <Torcida vida={vida} agir={agir} x={x} />}
        {parte === 'carreira' && <Escada42 degraus={escadaDoTecnico43(vida)} regras={regrasDoTecnico43(x.ano, paisDaCidade(p.municipioId))} />}
        {parte === 'mesa' && <Mesa43 vida={vida} agir={agir} area="tecnico" />}
        {parte === 'livro' && <Livro42View livro={x.livro} vazio="Os anos começam a contar quando a primeira temporada fechar." />}
      </div>
    </section>
  );
}
export default Tecnico43;
