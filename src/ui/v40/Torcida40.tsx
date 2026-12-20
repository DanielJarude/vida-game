/** VIDA 40 · item 3 — a torcida organizada na aba de atividades: escolher o time, o cargo, a gente, a gestão. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { BotaoAcao, Subnav } from '../comum';
import { sobDemanda } from '../util/sobDemanda';
const ClubePorDentro64 = sobDemanda(() => import('../v64/ClubePorDentro64').then(m => m.ClubePorDentro64));
import { AlasERivais41, Arquibancada41, Campanha41, Jogos41, Marcas41 } from '../v41/Torcida41';
import { legendaArquibancada54, MarcasArquibancada54, Sede54 } from '../v54/Torcida54';
import { Ano51 } from '../v41/Torcida51';
import { situacoesDoAno51 } from '../../motor/v41/torcida/torcida51';
import { grupoBanido41, jogosDoAno41, t41De } from '../../motor/v41/torcida/torcida41';
import { doClube } from '../../motor/dados/clubes';
import { CARGOS40, PRIORIDADES40, anoDeFundacao40, dadosDoGrupo40, faltaNaTorcida55, gruposDoClube40, opcoesDeTorcida40, torcidaAtiva40, type OpcaoDeTorcida40, type Prioridade40 } from '../../motor/sistemas/torcida40';
import { anoDe } from '../../motor/tempo';
import { dinheiro as formatarDinheiro } from '../../motor/texto';
import { ACOES_TORCIDA404, acoesDoCargo404, feitaNoAno404, precoDaAcao404 } from '../../motor/v40/torcida404';

type Props = { vida: Vida; agir: (a: Acao) => boolean };
const P = (op: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op });
const palavraDaReputacao = (n: number) => (n >= 80 ? 'respeitado por todos' : n >= 55 ? 'nome conhecido' : n >= 30 ? 'gente da casa' : n >= 12 ? 'começando a ser notado' : 'novato');
const palavraDoHumor = (n: number) => (n >= 70 ? 'em festa' : n >= 50 ? 'animada' : n >= 30 ? 'desconfiada' : 'revoltada');
const PORTE: Record<string, string> = { grande: 'uma das maiores do clube', media: 'porte médio', pequena: 'pequena, todo mundo se conhece' };
const linhaDoGrupo = (o: OpcaoDeTorcida40) => [o.desde ? `desde ${o.desde}` : o.generica ? 'sem nome próprio' : undefined, o.porte ? PORTE[o.porte] : undefined].filter(Boolean).join(' · ');
const palavraDaDiretoria = (n: number) => (n >= 30 ? 'boa' : n >= -20 ? 'fria' : 'de guerra');

export function Torcida40({ vida, agir }: Props) {
  const t = torcidaAtiva40(vida);
  const opcoes = t ? [] : opcoesDeTorcida40(vida);
  const [clube, setClube] = useState<string>('');
  const [parte, setParte] = useState<'ano' | 'jogos' | 'cargo' | 'alas' | 'marcas' | 'sede' | 'campeonato'>('ano');
  if (idade(vida) < 14) return null;
  if (!t) {
    if (!opcoes.length) return null;
    const clubes = [...new Set(opcoes.map(o => o.clube))];
    const clubeAtual = clubes.includes(clube) ? clube : clubes[0];
    const doTime = opcoes.filter(o => o.clube === clubeAtual);
    const veterano = vida.fatos['torcida:ativa'] !== undefined;
    return (
      <section className="torcida40" aria-labelledby="titulo-torcida40">
        <h2 id="titulo-torcida40" className="secao-fio">Torcida organizada</h2>
        <p className="nota">{veterano ? 'Você já ia aos jogos com a organizada. Diga de qual time e de qual torcida.' : 'A arquibancada de pé, a bateria, as caravanas. Escolha o time — e, onde houver mais de uma, a organizada.'}</p>
        <div className="grupo-acoes grupo-acoes--linha">
          <label className="campo"><span className="campo__rotulo">Time</span>
            <select value={clubeAtual} onChange={e => setClube(e.target.value)}>
              {clubes.map(c => { const n = opcoes.filter(o => o.clube === c).length; return <option key={c} value={c}>{c}{n > 1 ? ` — ${n} organizadas` : ''}</option>; })}
            </select>
          </label>
        </div>
        <ul className="torcida40__grupos">
          {doTime.map(o => (
            <li key={o.nome} className="torcida40__grupo">
              <strong>{o.nome}</strong>
              <span className="nota">{linhaDoGrupo(o)}</span>
              {o.nota && <span className="nota">{o.nota}</span>}
              <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'entrar', clube: o.clube, grupo: o.generica ? undefined : o.nome })} variante="secundario">Entrar</BotaoAcao>
            </li>
          ))}
        </ul>
      </section>
    );
  }
  const fundacao = anoDeFundacao40(t);
  const irmas = t.generica ? [] : gruposDoClube40(t.clube, t.pais, anoDe(vida.t)).filter(x => x.nome !== t.nome);
  const notaDoGrupo = t.generica ? undefined : dadosDoGrupo40(t.clube, t.nome)?.nota;
  const banido = t.banidoAte !== undefined && vida.t < t.banidoAte;
  const g = t.gestao;
  const x41 = t41De(vida, t);
  return (
    <section className="torcida40" aria-labelledby="titulo-torcida40">
      <h2 id="titulo-torcida40" className="secao-fio">{t.nome}</h2>
      <p className="nota">
        Organizada {t.generica ? 'sem nome próprio ainda' : doClube(t.clube)}{fundacao ? `, fundada em ${fundacao}` : ''}. Você é <strong>{CARGOS40[t.cargo]}</strong> · lá dentro: {palavraDaReputacao(t.reputacao)} · {t.jogos} {t.jogos === 1 ? 'jogo' : 'jogos'}, {t.caravanas} {t.caravanas === 1 ? 'caravana' : 'caravanas'}{t.brigas ? `, ${t.brigas} ${t.brigas === 1 ? 'confusão' : 'confusões'}` : ''}.
      </p>
      {notaDoGrupo && <p className="nota">{notaDoGrupo}</p>}
      {t.amigos.length > 0 && <p className="nota">Amigos da torcida: {t.amigos.map(id => vida.pessoas[id]?.nome).filter(Boolean).join(', ')}.</p>}
      {banido && <p className="nota">Longe dos estádios por decisão da Justiça até {Math.floor(t.banidoAte! / 12)}.</p>}
      <ol className="torcida40__degraus" aria-label="Cargos da torcida">
        {CARGOS40.map((c, i) => <li key={c} aria-current={i === t.cargo ? 'step' : undefined} className={i <= t.cargo ? 'torcida40__degrau torcida40__degrau--feito' : 'torcida40__degrau'}>{c}</li>)}
      </ol>
      {/* VIDA 41: a arquibancada desenhada pelo estado da torcida; as partes em abas (o modelo do Campo). */}
      <Arquibancada41 t={t} x={x41} banida={grupoBanido41(vida, x41)} marcas={<MarcasArquibancada54 t={t} agora={vida.t} />} legenda={legendaArquibancada54(t, vida.t)} />
      <Subnav rotulo={`Partes da ${t.nome}`} prefixo="torcida41" atual={parte} aoMudar={setParte} itens={[
        { id: 'ano', rotulo: 'O ano da torcida', conta: situacoesDoAno51(vida, t).filter(y => !y.aberta.feita).length },
        { id: 'jogos', rotulo: 'Jogos e caravanas', conta: jogosDoAno41(vida, t).filter(j => !j.feito).length },
        { id: 'cargo', rotulo: `O que é de ${CARGOS40[t.cargo]}` },
        { id: 'alas', rotulo: 'Alas e rivais' },
        { id: 'marcas', rotulo: 'A lei e as marcas', conta: x41.marcas.filter(m => m.ano === anoDe(vida.t)).length },
        { id: 'campeonato', rotulo: 'O campeonato', oque: 'A tabela, os títulos e a vaga continental do seu time' },
        { id: 'sede', rotulo: 'A sede' }
      ]} />
      <div id="torcida41-painel" role="tabpanel" aria-labelledby={`torcida41-aba-${parte}`}>
      {parte === 'ano' && <Ano51 vida={vida} agir={agir} t={t} />}
      {parte === 'jogos' && <Jogos41 vida={vida} agir={agir} t={t} />}
      {parte === 'campeonato' && <ClubePorDentro64 vida={vida} clube={t.clube} pais={t.pais} comContas={false} />}
      {parte === 'alas' && <AlasERivais41 vida={vida} agir={agir} t={t} />}
      {parte === 'marcas' && <Marcas41 vida={vida} agir={agir} t={t} />}
      {parte === 'cargo' && t.cargo < 3 && (
        <div className="grupo-acoes grupo-acoes--linha">
          <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'sede' })} variante="secundario">Ajudar na sede</BotaoAcao>
        </div>
      )}
      {parte === 'cargo' && <Campanha41 vida={vida} agir={agir} t={t} />}
      {parte === 'cargo' && <div className="tor404-bloco">
        <h3 className="tor404-titulo">O que é de {CARGOS40[t.cargo]}</h3>
        <ul className="tor404-acoes">
          {acoesDoCargo404(t.cargo, anoDe(vida.t)).map(a => {
            const d = ACOES_TORCIDA404[a];
            const feita = feitaNoAno404(vida, a);
            const preco = precoDaAcao404(vida, a);
            return (
              <li key={a} className={`tor404-acao${feita ? ' tor404-acao--feita' : ''}`}>
                <strong>{d.nome}</strong>
                <span className="nota">{d.sobre}</span>
                {feita ? <span className="tor404-feita">Feito este ano</span> : <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida404', acao: a })} variante="secundario">{preco ? `Fazer (${formatarDinheiro(preco)}${d.caixa ? ' do caixa' : ''})` : 'Fazer'}</BotaoAcao>}
              </li>
            );
          })}
          {t.cargo === 4 && (
            <li className="tor404-acao">
              <strong>Disputar a presidência</strong>
              <span className="nota">A eleição é uma vez por ano: o nome lá dentro, os amigos e a chapa montada pesam.</span>
              <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'candidatar' })} variante="secundario">Disputar</BotaoAcao>
            </li>
          )}
        </ul>
        {(() => { const f = faltaNaTorcida55(vida, t); return f && <p className="nota" data-falta55><strong>Para ser {f.nome}:</strong> {f.falta}. Jogo, caravana e sede dão nome; um ano parado tira.</p>; })()}
        {t.cargo < 5 && <p className="nota tor404-proximo">Em {CARGOS40[t.cargo + 1]}: {acoesDoCargo404(t.cargo + 1, anoDe(vida.t)).map(a => ACOES_TORCIDA404[a].nome.toLowerCase()).join('; ')}{t.cargo + 1 === 4 ? '; disputar a presidência' : ''}.</p>}
      </div>}
      {/* VIDA 54: a sede com salas clicáveis (cada uma com o que fazer) no lugar do desenho sem ação. */}
      {parte === 'sede' && <Sede54 vida={vida} agir={agir} t={t} />}
      {parte === 'sede' && irmas.length > 0 && (
        <details className="torcida40__irmas">
          <summary>As outras organizadas {doClube(t.clube)} ({irmas.length})</summary>
          <p className="nota">Trocar de torcida é recomeçar perto do chão — e metade dos amigos fica na velha.</p>
          <div className="grupo-acoes grupo-acoes--linha">
            {irmas.map(x => <BotaoAcao key={x.nome} vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'trocar', grupo: x.nome })} variante="discreto">{`Trocar pela ${x.nome}`}</BotaoAcao>)}
          </div>
        </details>
      )}
      {parte === 'sede' && t.historico.length > 0 && (
        <details className="tor404-historia" open>
          <summary>A sua história na {t.nome} ({t.historico.length})</summary>
          <ol className="cc404-linha-do-tempo">{[...t.historico].reverse().slice(0, 20).map((h, k) => <li key={k}><span className="cc404-data">{anoDe(h.t)}</span><span>{h.texto}</span></li>)}</ol>
        </details>
      )}
      {parte === 'cargo' && g && (
        <div className="torcida40__gestao">
          <h3>A presidência</h3>
          <p className="nota">Caixa: {formatarDinheiro(g.caixa)} · {g.socios.toLocaleString('pt-BR')} sócios · arquibancada {palavraDoHumor(g.humor)} · relação com a diretoria do clube: {palavraDaDiretoria(g.diretoria)}.</p>
          <p className="nota">Uma prioridade por ano; o resultado chega no fim do ano.{g.prioridade ? ` Este ano: ${PRIORIDADES40[g.prioridade].nome.toLowerCase()}.` : ''}</p>
          <div className="grupo-acoes">
            {(Object.keys(PRIORIDADES40) as Prioridade40[]).map(p => (
              <BotaoAcao key={p} vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'gerir', prioridade: p })} variante="secundario">
                {PRIORIDADES40[p].nome}<span className="torcida40__sobre"> — {PRIORIDADES40[p].sobre}</span>
              </BotaoAcao>
            ))}
          </div>
        </div>
      )}
      </div>
      <div className="grupo-acoes grupo-acoes--linha"><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'sair' })} variante="discreto">Sair da torcida</BotaoAcao></div>
    </section>
  );
}
