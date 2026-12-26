/**
 * VIDA 41 · o clube por dentro: as finanças (o controle da época, o demonstrativo linha a linha, as parcelas, as rendas de
 * vários anos, a dívida renegociada, o julgamento), o calendário da temporada (os assuntos da mesa em cada fase) e o
 * caminho do sócio (do quadro social à presidência, com o conselho desenhado).
 */
import { ACOES_PRESIDENCIA65, ROTULO_PRESIDENCIA65, SOBRE_PRESIDENCIA65, leituraDaPresidencia65 } from '../../motor/v65/presidencia65';
import { CARGO_DA_ACAO65, ROTULO_DIRETORIA65, type AcaoDiretoria65 } from '../../motor/v65/diretoria65';
import { useMemo, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { BotaoAcao } from '../comum';
import { dinheiroCurto as dinheiroDaVida, dinheiroDoClubeCurto as dinheiroCurto } from '../apresentar';
import { anoDe } from '../../motor/tempo';
import { doClube } from '../../motor/dados/clubes';
import { leituraFinanceira41, renegociacaoPossivel41, type OpClube41 } from '../../motor/v41/clube/financas41';
import { FASES41, FASE_DO_ASSUNTO41, rendasDoClube41 } from '../../motor/v41/clube/mesa41';
import {
  CARGOS_SOCIO41, PASTAS41, anoDeEleicao41, clubesParaSe41, mensalidade41, nomeDoCargo41, porqueNaoAssociativo41, precoDaSaf41, proximaEleicao41, socioAtivo41,
  type AcaoSocio41, type OpSocio41
} from '../../motor/v41/clube/socio41';
import { Hemiciclo41 } from './Hemiciclo41';
import { sobDemanda } from '../util/sobDemanda';
const ClubePorDentro64 = sobDemanda(() => import('../v64/ClubePorDentro64').then(m => m.ClubePorDentro64));
import './vida41.css';

type Agir = (a: Acao) => boolean;
const P = (op: OpClube41 | OpSocio41): Acao => ({ tipo: 'personalizar', op } as Acao);
const pct = (x: number) => `${Math.round(x * 100)}%`;

/* ------------------------------------------------------------------ as finanças */

export function Financas41({ vida, agir }: { vida: Vida; agir: Agir }) {
  const c = vida.clube20!;
  const ano = anoDe(vida.t);
  const l = leituraFinanceira41(vida, c);
  const h = c.historico[c.historico.length - 1];
  const contas = h?.contas41;
  const maxLinha = Math.max(1, ...(contas ? [...contas.receitas, ...contas.despesas].map(x => Math.abs(x.valor)) : [1]));
  const rendas = rendasDoClube41(c, ano);
  const reneg = renegociacaoPossivel41(vida, c);
  const teto = l.regime.teto;
  const passou = teto !== undefined && l.razao > teto;
  return (
    <div className="fin41">
      <section className={teto !== undefined ? 'fin41__regime fin41__regime--teto' : 'fin41__regime'} aria-labelledby="fin41-regime">
        <h4 id="fin41-regime">{l.regime.nome}</h4>
        <p className="nota">{l.regime.texto}</p>
        <div className={passou ? 'fin41__barra fin41__barra--ruim' : 'fin41__barra'} role="img" aria-label={`Custo do elenco: ${pct(l.razao)} da receita${teto !== undefined ? `; teto de ${pct(teto)}` : ''}`}>
          <i style={{ width: `${Math.min(100, l.razao * 100)}%` }} />
          {teto !== undefined && <b style={{ left: `${Math.min(99, teto * 100)}%` }} />}
        </div>
        <p className="fin41__leg"><span>Custo do elenco: <strong>{pct(l.razao)}</strong> da receita</span><span>{teto !== undefined ? `teto ${pct(teto)}${l.folga !== undefined ? ` · folga ${dinheiroCurto(l.folga)} por ano` : ''}` : 'sem teto nesta época e liga'}</span></p>
        {l.proibido && <p className="fin41__julgamento fin41__julgamento--ruim" role="alert">Punição em vigor: o clube não pode registrar jogadores neste ano.</p>}
        {c.fin41?.julgamento && c.fin41.julgamento.tom !== 'neutro' && <p className={c.fin41.julgamento.tom === 'ruim' ? 'fin41__julgamento fin41__julgamento--ruim' : 'fin41__julgamento'}>{c.fin41.julgamento.texto}</p>}
      </section>
      <section className="fin41__bloco" aria-labelledby="fin41-dem">
        <h4 id="fin41-dem">Demonstrativo {h ? `da temporada ${h.ano}` : ''}</h4>
        {!contas ? <p className="nota">O demonstrativo linha a linha aparece quando a primeira temporada fechar.</p> : (
          <>
            <ul className="fin41__linhas" aria-label="Receitas">
              {contas.receitas.map(x => <li key={x.rotulo}><span>{x.rotulo}</span><i style={{ width: `${Math.max(2, Math.abs(x.valor) / maxLinha * 90)}px` }} /><span>{dinheiroCurto(x.valor)}</span></li>)}
              <li className="fin41__total"><span>Receita</span><span /><span>{dinheiroCurto(h!.receita)}</span></li>
            </ul>
            <ul className="fin41__linhas fin41__linhas--desp" aria-label="Despesas">
              {contas.despesas.map(x => <li key={x.rotulo}><span>{x.rotulo}</span><i style={{ width: `${Math.max(2, Math.abs(x.valor) / maxLinha * 90)}px` }} /><span>−{dinheiroCurto(x.valor)}</span></li>)}
              <li className="fin41__total"><span>Despesa</span><span /><span>−{dinheiroCurto(h!.despesa)}</span></li>
            </ul>
            <p className={h!.receita >= h!.despesa ? 'nota' : 'nota fin41__previa--ruim'}>Resultado: {h!.receita >= h!.despesa ? '+' : '−'}{dinheiroCurto(Math.abs(h!.receita - h!.despesa))}. Caixa {dinheiroCurto(c.caixa)}, dívida {dinheiroCurto(c.divida)}.</p>
          </>
        )}
      </section>
      {(rendas.length > 0 || (c.fin41?.parcelas.length ?? 0) > 0) && (
        <section className="fin41__bloco" aria-labelledby="fin41-anos">
          <h4 id="fin41-anos">O que já está contratado para os próximos anos</h4>
          <ul className="fin41__linhas">
            {rendas.map(x => <li key={x.chave}><span>{x.rotulo} (até {x.ate})</span><span /><span className={x.valor < 0 ? 'fin41__previa--ruim' : undefined}>{x.valor >= 0 ? '+' : '−'}{dinheiroCurto(Math.abs(x.valor))}/ano</span></li>)}
            {(c.fin41?.parcelas ?? []).map((p, k) => <li key={k}><span>Parcela de {p.quem} ({p.ano})</span><span /><span className="fin41__previa--ruim">−{dinheiroCurto(p.valor)}</span></li>)}
          </ul>
        </section>
      )}
      <section className="fin41__bloco" aria-labelledby="fin41-divida">
        <h4 id="fin41-divida">A dívida</h4>
        {l.reneg && l.reneg.ate >= ano ? <p className="nota">Renegociada por {l.reneg.nome}: juros de {pct(l.reneg.juros)} ao ano até {l.reneg.ate}{l.reneg.profut ? '; a folha precisa ficar até 80% da receita, ou o benefício cai' : ''}.</p> : <p className="nota">{reneg.texto}</p>}
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'clube41', acao: 'renegociar' })}>Renegociar por {reneg.nome} · juros de {pct(reneg.juros)} por {reneg.anos} anos</BotaoAcao>
      </section>
      {(c.fin41?.excessos.length ?? 0) > 0 && (
        <section className="fin41__bloco" aria-labelledby="fin41-hist">
          <h4 id="fin41-hist">As punições</h4>
          <ul className="socio41__hist">{c.fin41!.excessos.slice().reverse().map(e => <li key={e.ano}><span>{e.ano}</span>{e.punicao} ({e.regime === 'uefa_equilibrio' ? 'prejuízo de três anos' : `custo do elenco ${pct(e.razao)}, teto ${pct(e.teto)}`})</li>)}</ul>
        </section>
      )}
    </div>
  );
}

/** A prévia de uma contratação: como fica o custo do elenco com o salário dele. */
export function PreviaContratacao41({ vida, salario }: { vida: Vida; salario: number }) {
  const c = vida.clube20!;
  const l = leituraFinanceira41(vida, c, salario);
  if (l.com === undefined) return null;
  const teto = l.regime.teto;
  const passa = teto !== undefined && l.com > teto;
  return <span className={passa ? 'fin41__previa fin41__previa--ruim' : 'fin41__previa'}>Custo do elenco {pct(l.razao)} → {pct(l.com)}{teto !== undefined ? ` (teto ${pct(teto)}${passa ? ': punição no fim do ano' : ''})` : ''}</span>;
}

/* ------------------------------------------------------------------ o calendário da temporada */

export function Calendario41({ vida }: { vida: Vida }) {
  const c = vida.clube20!;
  const ano = anoDe(vida.t);
  const abertos = c.mesa31 ?? [];
  const resolvidos = (c.mesaHist31 ?? []).filter(x => x.ano === ano);
  const naFase = (f: string) => [
    ...abertos.filter(s => (FASE_DO_ASSUNTO41[s.tipo] ?? 'campeonato') === f).map(s => ({ id: s.id, titulo: s.titulo, aberto: true })),
    ...resolvidos.filter(s => (FASE_DO_ASSUNTO41[s.tipo] ?? 'campeonato') === f).map((s, k) => ({ id: `${s.tipo}_${k}`, titulo: s.titulo, aberto: false }))
  ];
  return (
    <ol className="cal41" aria-label={`A temporada ${ano}, por fase`}>
      {FASES41.map(f => {
        const itens = naFase(f.id);
        return (
          <li key={f.id} className={itens.some(x => x.aberto) ? 'cal41__fase cal41__fase--viva' : 'cal41__fase'}>
            <span className="cal41__nome">{f.nome}</span>
            <span className="cal41__meses">{f.meses}</span>
            {itens.map(x => <span key={x.id} className={x.aberto ? 'cal41__item cal41__item--aberto' : 'cal41__item'}>{x.aberto ? '● ' : '✓ '}{x.titulo}</span>)}
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ o sócio */

const S = (acao: AcaoSocio41): Acao => P({ o: 'socio41', acao } as OpSocio41);

/** Virar sócio: a lista dos clubes do país (os associativos com botão; os outros, com o porquê). */
export function VirarSocio41({ vida, agir }: { vida: Vida; agir: Agir }) {
  const [busca, setBusca] = useState('');
  const lista = useMemo(() => clubesParaSe41(vida), [vida]);
  const filtrada = lista.filter(x => !busca || x.nome.toLowerCase().includes(busca.toLowerCase())).sort((a, b) => Number(b.associativo) - Number(a.associativo) || a.nome.localeCompare(b.nome)).slice(0, 60);
  const algumAssociativo = lista.some(x => x.associativo);
  return (
    <section className="socio41" aria-labelledby="socio41-virar">
      <h3 id="socio41-virar" className="subtitulo">Ou: o caminho do sócio até a presidência</h3>
      <p className="nota">Onde o clube é uma associação, quem manda é eleito: sócio, conselheiro, diretor, vice e presidente. O dinheiro do clube não é seu — o poder vem do voto. Anuidade de {dinheiroDaVida(mensalidade41(vida))}.</p>
      {!algumAssociativo ? <p className="socio41__nao">{porqueNaoAssociativo41(lista[0]?.pais ?? '')}</p> : (
        <>
          <div className="socio41__busca"><label>Buscar clube <input type="search" value={busca} onChange={e => setBusca(e.target.value)} /></label></div>
          <ul className="socio41__clubes">
            {filtrada.map(x => (
              <li key={x.nome} className="socio41__clube">
                <strong>{x.nome}</strong>
                <span className="socio41__nao">{x.porte}</span>
                {x.associativo ? <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'socio41', acao: 'associar', clube: x.nome, pais: x.pais })}>Virar sócio</BotaoAcao> : <span className="socio41__nao">clube-empresa: não tem eleição</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

/** O sócio por dentro: o cargo, o conselho desenhado, as ações do cargo, a eleição, o convite, a história. */
export function Socio41({ vida, agir }: { vida: Vida; agir: Agir }) {
  const s = socioAtivo41(vida);
  if (!s) return null;
  const ano = anoDe(vida.t);
  const eleicao = anoDeEleicao41(s, ano);
  const cadeirasSit = Math.round(s.situacao * 0.8), cadeirasOp = 80 - cadeirasSit;
  const voceNoConselho = s.cargo >= 1;
  const bancadas = [
    { id: 'sit', nome: s.cargo === 4 ? 'Situação (a sua base)' : `Situação (grupo de ${s.presidente.nome.split(' ')[0]})`, cadeiras: cadeirasSit, cor: 'var(--bom)', voce: voceNoConselho && (s.cargo === 4 || s.grupo === 'situacao') },
    { id: 'op', nome: 'Oposição', cadeiras: cadeirasOp, cor: 'var(--ruim)', voce: voceNoConselho && s.cargo < 4 && s.grupo === 'oposicao' }
  ];
  const acoes: [AcaoSocio41, string][] = [];
  const add = (a: AcaoSocio41, rotulo: string) => acoes.push([a, rotulo]);
  if (s.cargo <= 3) { add('sede', 'Frequentar a sede e as assembleias'); add('social', 'Ajudar no clube social e nos esportes amadores'); }
  if (s.cargo <= 1) { add('grupo_situacao', 'Fechar com a situação'); add('grupo_oposicao', 'Ir para a oposição'); }
  if (s.cargo === 0) add('candidatar_conselho', 'Candidatar-se ao conselho deliberativo');
  if (s.cargo === 1) { add('votar_aprovar', 'Votar pela aprovação das contas'); add('votar_reprovar', 'Votar contra as contas'); add('investigar', 'Pedir investigação da gestão'); }
  if (s.cargo >= 1 && s.cargo <= 3) add('discurso', 'Discursar no conselho');
  if (s.cargo === 2) { add('pasta', `Trabalhar a pasta (${PASTAS41[s.pasta ?? 'social'].faz})`); add('enfrentar', 'Bater de frente com o presidente'); add('deixar_pasta', 'Entregar a pasta'); }
  if (s.cargo === 1 || s.cargo === 2) add('candidatar_vice', 'Ser vice na chapa da situação');
  if (s.cargo === 3) { add('substituir', 'Substituir o presidente'); add('sucessao', 'Preparar a sucessão'); }
  // VIDA 65: o que o diretor e o vice fazem no resto do ano.
  for (const [k, c] of Object.entries(CARGO_DA_ACAO65)) if (c === s.cargo) add(k as AcaoSocio41, ROTULO_DIRETORIA65[k as AcaoDiretoria65]);
  if (s.cargo === 4) for (const k of ACOES_PRESIDENCIA65) add(k, ROTULO_PRESIDENCIA65[k]);
  if (s.cargo >= 1) add('candidatar_presidente', s.cargo === 4 ? 'Candidatar-se à reeleição' : 'Lançar chapa à presidência');
  if (s.campanha?.ano === ano) { add('campanha_visitar', 'Campanha: visitar os sócios'); add('campanha_debate', 'Campanha: debate'); add('campanha_alianca', 'Campanha: aliança com um grupo menor'); }
  if (s.cargo === 4) { add('recompor', 'Dar cargos à oposição para acalmar o conselho'); add('renunciar', 'Renunciar à presidência'); }
  return (
    <section className="socio41" aria-labelledby="socio41-titulo">
      <h3 id="socio41-titulo" className="subtitulo">{s.cargo === 4 ? 'Sócios e conselho' : `Sócio ${doClube(s.clube)}`}</h3>
      <ol className="socio41__degraus" aria-label="Do sócio ao presidente">
        {CARGOS_SOCIO41.map((nome, k) => <li key={nome} className={k <= s.cargo ? 'socio41__degrau socio41__degrau--feito' : 'socio41__degrau'} aria-current={k === s.cargo ? 'step' : undefined}>{k === 2 && s.cargo === 2 ? nomeDoCargo41(s) : nome}</li>)}
      </ol>
      <p className="socio41__numeros">
        <span>Prestígio <b>{s.prestigio}</b></span>
        <span>Grupo <b>{s.cargo === 4 ? 'você comanda a situação' : s.grupo === 'situacao' ? 'situação' : s.grupo === 'oposicao' ? 'oposição' : 'nenhum'}</b></span>
        <span>{s.cargo === 4 && s.mandato ? <>Mandato <b>{s.mandato.inicio}–{s.mandato.fim}</b>{s.mandato.numero > 1 ? ' (reeleito)' : ''}</> : <>Presidente <b>{s.presidente.nome}</b></>}</span>
        <span>Eleição <b>{eleicao ? `neste ano (${ano})` : proximaEleicao41(s, ano)}</b></span>
        {s.campanha?.ano === ano && <span>Campanha <b>{s.campanha.cargo === 'conselho' ? 'ao conselho' : s.campanha.cargo === 'vice' ? 'de vice' : 'à presidência'} · {s.campanha.pontos} pontos</b></span>}
      </p>
      {/* VIDA 64: o conselheiro vota as contas com as contas diante dos olhos (e o campeonato, para entender o ano). */}
      <ClubePorDentro64 vida={vida} clube={s.clube} pais={s.pais} comContas />
      <Hemiciclo41 rotulo="O conselho deliberativo" bancadas={bancadas} />
      {s.convite && s.convite.ano === ano && (
        <div className="socio41__convite" role="status">
          <strong>{s.presidente.nome} convidou você para ser {PASTAS41[s.convite.pasta].nome}</strong>
          <p className="nota">Cuida de {PASTAS41[s.convite.pasta].faz}. Cargo sem salário; a cobrança é de profissional.</p>
          <div className="grupo-acoes"><BotaoAcao vida={vida} agir={agir} acao={S('aceitar_convite')}>Aceitar</BotaoAcao><BotaoAcao vida={vida} agir={agir} acao={S('recusar_convite')} variante="discreto">Recusar</BotaoAcao></div>
        </div>
      )}
      {s.cargo === 4 && vida.clube20 && <PainelPresidencia65 vida={vida} inicio={s.mandato?.inicio} />}
      <div className="socio41__grupo">
        <h4>O que fazer neste ano ({nomeDoCargo41(s)})</h4>
        <div className="grupo-acoes grupo-acoes--linha">{acoes.map(([a, rot]) => <BotaoAcao key={a} vida={vida} agir={agir} acao={S(a)} variante="secundario">{rot}</BotaoAcao>)}</div>
        {s.cargo === 4 && s.pais === 'BR' && !s.saf && vida.clube20 && (
          <>
            <p className="nota">A SAF (Lei 14.193/2021): o conselho vota; 90% do futebol vão para um investidor, a associação fica com as ações classe A e o veto nas decisões que a lei lhe reserva.</p>
            <div className="grupo-acoes grupo-acoes--linha">
              <BotaoAcao vida={vida} agir={agir} acao={S('saf_externo')}>Propor a SAF com um investidor de fora</BotaoAcao>
              <BotaoAcao vida={vida} agir={agir} acao={S('saf_voce')}>Propor a SAF e comprar você · {dinheiroCurto(precoDaSaf41(vida))}</BotaoAcao>
            </div>
          </>
        )}
        {s.saf && <p className="nota">O futebol é uma SAF desde {s.saf.ano} ({s.saf.voce ? 'você é o dono' : s.saf.investidor}).</p>}
        {s.cargo < 4 && <BotaoAcao vida={vida} agir={agir} acao={S('sair')} variante="discreto">Deixar de ser sócio</BotaoAcao>}
      </div>
      {s.cargo === 4 && s.contas.length > 0 && <p className="nota">As contas no conselho: {s.contas.slice(-4).map(x => `${x.ano} ${x.aprovadas ? 'aprovadas' : 'reprovadas'} (${x.placar})`).join(' · ')}.</p>}
      {s.historico.length > 0 && (
        <details>
          <summary>A sua história no clube</summary>
          <ul className="socio41__hist">{s.historico.slice(0, 15).map((h, k) => <li key={k}><span>{anoDe(h.t)}</span>{h.texto}</li>)}</ul>
        </details>
      )}
    </section>
  );
}

/** VIDA 65: o painel de quem preside: contas, torcida, conselho e o que cada rotina faz. */
function PainelPresidencia65({ vida, inicio }: { vida: Vida; inicio?: number }) {
  const c = vida.clube20!;
  const s = vida.socio41!;
  const l = leituraDaPresidencia65(vida, c, inicio);
  const m = (n: number) => dinheiroCurto(n);
  const sel = l.verdadeiro === 'saudavel' ? 'contas em ordem' : l.verdadeiro === 'apertado' ? 'contas apertadas' : 'contas no vermelho';
  return (
    <section className="socio41__grupo" aria-label="O painel da presidência" data-presidencia65>
      <h4>O painel da presidência</h4>
      <ul className="lista-simples">
        <li><b>Caixa</b> {m(l.caixa)} · <b>Dívida</b> {m(l.divida)} <span className="nota">({sel})</span></li>
        {l.receita !== undefined && <li><b>Último ano</b> receita {m(l.receita)}, despesa {m(l.despesa ?? 0)}, resultado {m(l.resultado ?? 0)}</li>}
        <li><b>Torcida</b> {l.palavraTorcida} ({Math.round(l.torcida)}/100){l.tendencia !== undefined ? `, ${l.tendencia === 0 ? 'igual a quando você assumiu' : l.tendencia > 0 ? `+${l.tendencia} desde que você assumiu` : `${l.tendencia} desde que você assumiu`}` : ''}</li>
        <li><b>Conselho</b> a sua base tem {Math.round(s.situacao)}/100 · <b>Prestígio</b> {Math.round(s.prestigio)}/100 · <b>Reputação do clube</b> {Math.round(l.reputacao)}/100</li>
      </ul>
      {l.linhas.length > 0 && (
        <details>
          <summary>De onde veio e para onde foi o dinheiro</summary>
          <ul className="lista-simples">{l.linhas.map((x, k) => <li key={k}>{x.entrada ? 'Entrou' : 'Saiu'}: {x.rotulo} · {m(x.valor)}</li>)}</ul>
        </details>
      )}
      {l.frasesDoAno.length > 0 && <p className="nota">{l.frasesDoAno.join(' ')}</p>}
      <details>
        <summary>O que cada rotina faz</summary>
        <ul className="lista-simples">{ACOES_PRESIDENCIA65.map(k => <li key={k}><b>{ROTULO_PRESIDENCIA65[k]}</b>: {SOBRE_PRESIDENCIA65[k]}</li>)}</ul>
      </details>
    </section>
  );
}
