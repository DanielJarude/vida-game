/** VIDA 40 · item 3 — a torcida organizada na aba de atividades: escolher o time, o cargo, a gente, a gestão. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { BotaoAcao } from '../comum';
import { doClube } from '../../motor/dados/clubes';
import { CARGOS40, PRIORIDADES40, anoDeFundacao40, dadosDoGrupo40, gruposDoClube40, opcoesDeTorcida40, torcidaAtiva40, type OpcaoDeTorcida40, type Prioridade40 } from '../../motor/sistemas/torcida40';
import { anoDe } from '../../motor/tempo';
import { dinheiro as formatarDinheiro } from '../../motor/texto';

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
  return (
    <section className="torcida40" aria-labelledby="titulo-torcida40">
      <h2 id="titulo-torcida40" className="secao-fio">{t.nome}</h2>
      <p className="nota">
        Organizada {t.generica ? 'sem nome próprio ainda' : doClube(t.clube)}{fundacao ? `, fundada em ${fundacao}` : ''}. Você é <strong>{CARGOS40[t.cargo]}</strong> · lá dentro: {palavraDaReputacao(t.reputacao)} · {t.jogos} jogos, {t.caravanas} caravanas{t.brigas ? `, ${t.brigas} ${t.brigas === 1 ? 'confusão' : 'confusões'}` : ''}.
      </p>
      {notaDoGrupo && <p className="nota">{notaDoGrupo}</p>}
      {t.amigos.length > 0 && <p className="nota">Amigos da torcida: {t.amigos.map(id => vida.pessoas[id]?.nome).filter(Boolean).join(', ')}.</p>}
      {banido && <p className="nota">Longe dos estádios por decisão da Justiça até {Math.floor(t.banidoAte! / 12)}.</p>}
      <ol className="torcida40__degraus" aria-label="Cargos da torcida">
        {CARGOS40.map((c, i) => <li key={c} aria-current={i === t.cargo ? 'step' : undefined} className={i <= t.cargo ? 'torcida40__degrau torcida40__degrau--feito' : 'torcida40__degrau'}>{c}</li>)}
      </ol>
      <div className="grupo-acoes grupo-acoes--linha">
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'jogo' })} variante="secundario">Ir ao jogo com a torcida</BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'caravana' })} variante="secundario">Ir na caravana</BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'sede' })} variante="secundario">Ajudar na sede</BotaoAcao>
        {t.cargo === 4 && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'candidatar' })} variante="secundario">Disputar a presidência</BotaoAcao>}
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'sair' })} variante="discreto">Sair da torcida</BotaoAcao>
      </div>
      {irmas.length > 0 && (
        <details className="torcida40__irmas">
          <summary>As outras organizadas {doClube(t.clube)} ({irmas.length})</summary>
          <p className="nota">Trocar de torcida é recomeçar perto do chão — e metade dos amigos fica na velha.</p>
          <div className="grupo-acoes grupo-acoes--linha">
            {irmas.map(x => <BotaoAcao key={x.nome} vida={vida} agir={agir} acao={P({ o: 'torcida40', acao: 'trocar', grupo: x.nome })} variante="discreto">{`Trocar pela ${x.nome}`}</BotaoAcao>)}
          </div>
        </details>
      )}
      {g && (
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
    </section>
  );
}
