/**
 * VIDA 41 · a torcida com peso, na tela: a arquibancada desenhada (o tamanho, as alas, o humor, a festa, o banimento), os
 * jogos da temporada (os clássicos em destaque), a caravana em etapas, as alas e os rivais com memória, as marcas da lei.
 */
import type { ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { AlvoDaEmboscada66 } from '../v66/esporte/AlvoTorcida66';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { oClube } from '../../motor/dados/clubes';
import { dinheiro } from '../../motor/texto';
import type { Torcida40 } from '../../motor/sistemas/torcida40';
import { linhaDaBriga60, NOME_DO_COMECO60 } from '../../motor/sistemas/briga60';
import {
  ETAPAS_CARAVANA41, MODOS41, NOMES_CAMPANHA41, OFENSIVAS60, precoOfensiva60, anoDeEleicao41, apoioDasAlas41, grupoBanido41, incidenteDaEtapa51, jogosDoAno41, opcoesDaEtapa51, precoAdvogado41, precoPromessa41, regimeTorcida41, t41De,
  type Ala41, type ModoJogo41, type OpTorcida41, type T41
} from '../../motor/v41/torcida/torcida41';
import './vida41.css';

type Agir = (a: Acao) => boolean;
const P = (op: OpTorcida41): Acao => ({ tipo: 'personalizar', op } as Acao);
const MES = ['', 'jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const COR_ALA: Record<Ala41['id'], string> = { bateria: 'var(--acao)', velha: 'var(--tinta-2)', bairro: 'var(--tom)', pista: 'var(--bom)', radicais: 'var(--ruim)' };
const cap = (s: string) => s.replace(/^./, c => c.toUpperCase());

/* ------------------------------------------------------------------ a arquibancada desenhada */

/**
 * O setor atrás do gol: uma cabeça por grupo de sócios, colorida pela ala; o bandeirão quando o humor está alto; vazio,
 * com a faixa da Justiça, quando a torcida está banida.
 */
export function Arquibancada41({ t, x, banida, marcas, legenda }: { t: Torcida40; x: T41; banida: boolean; /** VIDA 54: o que as ações deixaram no desenho. */ marcas?: ReactNode; legenda?: string[] }) {
  const socios = t.gestao?.socios ?? 1500;
  const humor = t.gestao?.humor ?? 55;
  const vivas = x.alas.filter(a => a.saiu === undefined);
  const total = Math.max(20, Math.min(220, Math.round(socios / 25)));
  const cab: { x: number; y: number; cor: string }[] = [];
  const pesoTotal = vivas.reduce((s, a) => s + a.peso, 0) || 1;
  let k = 0;
  const filas = 7;
  for (const a of vivas) {
    const n = Math.round(total * a.peso / pesoTotal);
    for (let i = 0; i < n; i++, k++) {
      const fila = k % filas;
      const col = Math.floor(k / filas);
      cab.push({ x: 14 + col * (292 / Math.ceil(total / filas)), y: 40 + fila * 12 + (col % 2) * 3, cor: COR_ALA[a.id] });
    }
  }
  const festa = humor >= 65;
  return (
    <figure className="arq41">
      <svg viewBox="0 0 320 140" role="img" aria-label={banida ? `A arquibancada vazia: a ${t.nome} está banida dos estádios` : `A arquibancada da ${t.nome}: ${socios.toLocaleString('pt-BR')} sócios, humor ${humor >= 65 ? 'em festa' : humor >= 45 ? 'animado' : humor >= 30 ? 'desconfiado' : 'revoltado'}${legenda?.length ? `; ${legenda.join(', ')}` : ''}`}>
        {/* os degraus */}
        {[...Array(filas + 1)].map((_, i) => <rect key={i} x="6" y={34 + i * 12} width="308" height="12" fill={i % 2 ? 'var(--bg-inset)' : 'transparent'} />)}
        <rect x="6" y="122" width="308" height="14" fill="var(--bom)" opacity="0.35" />
        <rect x="140" y="126" width="40" height="10" fill="none" stroke="var(--tinta-2)" strokeWidth="1" />
        {banida ? (
          <g>
            <rect x="60" y="64" width="200" height="22" rx="3" fill="var(--ruim)" opacity="0.9" />
            <text x="160" y="79" textAnchor="middle" fontSize="10" fill="#fff">SETOR INTERDITADO — DECISÃO JUDICIAL</text>
          </g>
        ) : (
          <>
            {cab.map((c, i) => <circle key={i} cx={c.x.toFixed(1)} cy={(c.y - (festa && i % 3 === 0 ? 2 : 0)).toFixed(1)} r="3.2" fill={c.cor} opacity="0.85" />)}
            {festa && <path d="M40 30 Q100 14 160 26 T280 24 L280 6 Q220 -2 160 8 T40 12 Z" fill="var(--tom)" opacity="0.8" />}
            {festa && <text x="160" y="21" textAnchor="middle" fontSize="9" fill="var(--tinta)">{t.nome.toUpperCase().slice(0, 40)}</text>}
            {!festa && humor < 30 && <rect x="90" y="16" width="140" height="14" rx="2" fill="var(--ruim)" opacity="0.8" />}
            {!festa && humor < 30 && <text x="160" y="26" textAnchor="middle" fontSize="8" fill="#fff">FORA, DIRETORIA</text>}
            {marcas}
          </>
        )}
      </svg>
      <figcaption className="hemi41__legenda">
        {vivas.map(a => <span key={a.id}><i style={{ background: COR_ALA[a.id] }} />{cap(a.nome)} · {a.peso}%</span>)}
        {!banida && legenda?.map(l => <span key={l} className="arq41__marca">{cap(l)}</span>)}
      </figcaption>
    </figure>
  );
}

/** A sede: os cômodos que a torcida tem (a quadra, a loja, o depósito de bandeiras, a sala da diretoria). */
export function Sede41({ t, vida }: { t: Torcida40; vida: Vida }) {
  const g = t.gestao;
  const loja = vida.fatos['torcida404:loja_desde'] !== undefined;
  const caixa = g?.caixa ?? 0;
  const salas = [
    { id: 'quadra', nome: 'Quadra e bateria', tem: true },
    { id: 'deposito', nome: 'Depósito de bandeiras', tem: t.cargo >= 1 || !!g },
    { id: 'loja', nome: loja ? 'Loja reformada' : 'Loja', tem: true, bom: loja },
    { id: 'diretoria', nome: 'Sala da diretoria', tem: t.cargo >= 3 }
  ];
  return (
    <figure className="sede41">
      <svg viewBox="0 0 240 90" role="img" aria-label={`A sede da ${t.nome}: ${salas.filter(s => s.tem).map(s => s.nome).join(', ')}${g ? `; caixa ${caixa >= 0 ? 'positivo' : 'no vermelho'}` : ''}`}>
        <rect x="4" y="18" width="232" height="68" fill="var(--bg-inset)" stroke="var(--fio)" />
        <path d="M4 18 L120 4 L236 18" fill="none" stroke="var(--tinta-2)" strokeWidth="1.2" />
        {salas.map((s, i) => (
          <g key={s.id} opacity={s.tem ? 1 : 0.35}>
            <rect x={10 + i * 57} y="28" width="51" height="52" fill={s.bom ? 'var(--tom-wash)' : 'transparent'} stroke="var(--fio)" />
            <text x={35 + i * 57} y="58" textAnchor="middle" fontSize="7" fill="var(--tinta)">{s.nome.split(' ')[0]}</text>
          </g>
        ))}
        {g && caixa < 0 && <text x="120" y="14" textAnchor="middle" fontSize="7" fill="var(--ruim)">contas atrasadas</text>}
      </svg>
    </figure>
  );
}

/* ------------------------------------------------------------------ os jogos */

export function Jogos41({ vida, agir, t }: { vida: Vida; agir: Agir; t: Torcida40 }) {
  const x = t41De(vida, t);
  const jogos = jogosDoAno41(vida, t);
  const banida = grupoBanido41(vida, x);
  const c = x.caravana;
  const jc = c ? jogos.find(j => j.id === c.jogo) : undefined;
  return (
    <div className="tor41">
      {c && jc && (
        <section className="tor41__caravana" aria-labelledby="tor41-car">
          <h4 id="tor41-car">Caravana para {jc.classico ? 'o clássico contra ' : ''}{oClube(jc.adversario)}{c.organiza ? ' · você organiza' : ''}</h4>
          <ol className="tor41__etapas">
            {ETAPAS_CARAVANA41.map((e, k) => <li key={e.id} className={k < c.etapa ? 'tor41__etapa tor41__etapa--feita' : k === c.etapa ? 'tor41__etapa tor41__etapa--agora' : 'tor41__etapa'} aria-current={k === c.etapa ? 'step' : undefined}>{e.titulo}{k < c.etapa ? `: ${opcoesDaEtapa51(c, k, jc.classico).find(o => o.id === c.escolhas[k])?.nome.toLowerCase() ?? ''}` : ''}</li>)}
          </ol>
          {incidenteDaEtapa51(c, c.etapa) && <p className="car51__imprevisto" role="status"><b>Imprevisto:</b> {incidenteDaEtapa51(c, c.etapa)!.texto}</p>}
          {(c.ocorridos ?? []).length > 0 && <ul className="car51__ficou">{c.ocorridos!.map((o, k) => <li key={k} className="nota">{o}</li>)}</ul>}
          <p className="nota">Risco até aqui: {c.risco <= -0.05 ? 'baixo' : c.risco <= 0.05 ? 'o de sempre' : c.risco <= 0.15 ? 'alto' : 'muito alto'} · festa: {c.festa >= 3 ? 'enorme' : c.festa >= 1 ? 'boa' : 'contida'}.</p>
          <div className="grupo-acoes">
            {opcoesDaEtapa51(c, c.etapa, jc.classico).map(o => <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'etapa', escolha: o.id })} ocultarImpossivel ocultarBloqueado>{o.nome}{o.risco > 0.04 ? ' · mais risco' : o.risco < -0.02 ? ' · mais seguro' : ''}</BotaoAcao>)}
          </div>
        </section>
      )}
      {banida && <p className="fin41__julgamento fin41__julgamento--ruim" role="alert">A {t.nome} está banida dos estádios até {x.grupoBanidoAte}: o torcedor vai sozinho, sem faixa e sem bateria; caravana oficial, nenhuma.</p>}
      <ul className="tor41__jogos" aria-label={`Os jogos de ${anoDe(vida.t)}`}>
        {jogos.map(j => (
          <li key={j.id} className={`tor41__jogo${j.classico ? ' tor41__jogo--classico' : ''}${j.feito ? ' tor41__jogo--feito' : ''}`}>
            <span className="tor41__mes">{MES[j.mes]}</span>
            <strong>{j.casa ? 'em casa' : 'fora'} · {j.classico ? 'Clássico: ' : ''}{j.adversario}</strong>
            {(j.fonte || j.emJogo) && !j.feito && <span className="nota">{j.fonte === 'liga' ? `Liga · rodada ${(j.rodada ?? 0) + 1}` : j.fonte === 'estadual' ? 'Estadual' : ''}{j.emJogo ? `${j.fonte ? ' · ' : ''}${j.emJogo}` : ''}</span>}
            {j.feito ? <span className={j.feito.briga ? 'nota fin41__previa--ruim' : 'nota'}>{j.feito.texto}</span> : (
              <div className="grupo-acoes grupo-acoes--linha">
                {j.casa ? (Object.keys(MODOS41) as ModoJogo41[]).filter(m => m !== 'provocar' || j.classico).map(m => (
                  <BotaoAcao key={m} vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'jogo', id: j.id, modo: m })} variante={m === 'cantar' ? 'secundario' : 'discreto'} ocultarImpossivel>{MODOS41[m].nome}</BotaoAcao>
                )) : <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'caravana', id: j.id })}>{t.cargo >= 2 ? 'Organizar a caravana' : 'Ir na caravana'}</BotaoAcao>}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ alas e rivais */

export function AlasERivais41({ vida, agir, t }: { vida: Vida; agir: Agir; t: Torcida40 }) {
  const x = t41De(vida, t);
  const ano = anoDe(vida.t);
  return (
    <div className="tor41">
      <section aria-labelledby="tor41-alas">
        <h4 id="tor41-alas">As alas · apoio a você {Math.round(apoioDasAlas41(x) * 100)}%</h4>
        <ul className="tor41__alas">
          {x.alas.map(a => (
            <li key={a.id} className={a.saiu !== undefined ? 'tor41__ala tor41__ala--fora' : 'tor41__ala'}>
              <span className="tor41__cor" style={{ background: COR_ALA[a.id] }} aria-hidden="true" />
              <strong>{cap(a.nome)}</strong>
              <span className="nota">{a.saiu !== undefined ? `rachou em ${a.saiu}` : `líder: ${a.lider} · ${a.peso}% da torcida`}</span>
              {a.saiu === undefined && <span className="tor41__apoio" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={a.apoio} aria-label={`Apoio de ${a.nome}`}><i style={{ width: `${a.apoio}%` }} /></span>}
              {a.saiu === undefined && t.cargo >= 2 && (
                <div className="grupo-acoes grupo-acoes--linha">
                  <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'ala', ala: a.id, modo: 'aproximar' })} variante="discreto">Aproximar</BotaoAcao>
                  <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'ala', ala: a.id, modo: 'enfrentar' })} variante="discreto">Enfrentar o líder</BotaoAcao>
                </div>
              )}
            </li>
          ))}
        </ul>
        {t.cargo < 2 && <p className="nota">Do organizador de caravana em diante, dá para conversar de igual com o líder de cada ala.</p>}
      </section>
      <section aria-labelledby="tor41-rivais">
        <h4 id="tor41-rivais">Os rivais</h4>
        {t.cargo >= 3 && (
          <div className="tor60__escolta">
            <p className="nota"><strong>{OFENSIVAS60.escolta.nome}</strong> · {dinheiro(precoOfensiva60(vida, 'escolta'))}. {OFENSIVAS60.escolta.sobre} {OFENSIVAS60.escolta.risco}</p>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'ofensiva', modo: 'escolta' })} variante="discreto">Reforçar a escolta</BotaoAcao>
          </div>
        )}
        {!x.rivais.length && <p className="nota">Este clube não tem rival catalogado na cidade nem no estado.</p>}
        <ul className="tor41__rivais">
          {x.rivais.map(rv => (
            <li key={rv.clube} className="tor41__rival">
              <strong>{rv.grupo}</strong> <span className="nota">({rv.clube})</span>
              <span className="tor41__odio" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={rv.odio} aria-label={`Rivalidade com a ${rv.grupo}`}><i style={{ width: `${rv.odio}%` }} /></span>
              <span className="nota">{rv.vencidas + rv.perdidas ? `Brigas: ${rv.vencidas} ${rv.vencidas === 1 ? 'vencida' : 'vencidas'}, ${rv.perdidas} ${rv.perdidas === 1 ? 'perdida' : 'perdidas'}. ` : ''}{rv.ultimo ? `Lembram ${rv.ultimo.texto} (${rv.ultimo.ano}). ` : ''}{rv.pactoAte !== undefined && rv.pactoAte >= ano ? `Pacto de paz até ${rv.pactoAte}.` : ''}</span>
              {t.cargo >= 3 && (
                <div className="grupo-acoes grupo-acoes--linha">
                  <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'rival', clube: rv.clube, modo: 'pacto' })} variante="discreto">Propor pacto de paz</BotaoAcao>
                  <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'rival', clube: rv.clube, modo: 'faixa' })} variante="discreto">Faixa provocando</BotaoAcao>
                </div>
              )}
              {t.cargo >= 3 && (
                <details className="tor60__ofensiva" data-ofensiva60={rv.clube}>
                  <summary>A diretoria contra a {rv.grupo}</summary>
                  {(['recado', 'marcar', 'emboscada'] as const).map(m => {
                    const o = OFENSIVAS60[m];
                    const alcanca = t.cargo >= o.cargo;
                    return (
                      <div key={m} className="tor60__acao">
                        <strong>{o.nome}</strong> <span className="nota">· {alcanca ? `${dinheiro(precoOfensiva60(vida, m))} · pede rivalidade de ${o.minOdio}` : o.cargo === 4 ? 'da vice-presidência em diante' : 'da diretoria'}</span>
                        <p className="nota">{o.sobre}</p>
                        <p className="nota tor60__risco">{o.risco}</p>
                        {alcanca && (
                          <div className="grupo-acoes grupo-acoes--linha">
                            {m === 'recado'
                              ? <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'ofensiva', modo: m, clube: rv.clube })} variante="discreto">Mandar o recado</BotaoAcao>
                              : m === 'emboscada' ? <AlvoDaEmboscada66 vida={vida} agir={agir} clube={rv.clube} />
                              : <>
                                <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'ofensiva', modo: m, clube: rv.clube, presenca: 'ir' })} variante="discreto">{m === 'marcar' ? 'Marcar e ir junto' : 'Armar e ir junto'}</BotaoAcao>
                                <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'ofensiva', modo: m, clube: rv.clube, presenca: 'mandar' })} variante="discreto">{m === 'marcar' ? 'Marcar e ficar longe' : 'Mandar fazer, sem ir'}</BotaoAcao>
                              </>}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </details>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ as marcas e a lei */

const NOME_MARCA: Record<string, string> = { lesao: 'Lesão', detido: 'Delegacia', processo: 'Processo', afastado: 'Afastado', indenizacao: 'Indenização', grupo_banido: 'Torcida banida', cadastro: 'Cadastro', racha: 'Racha', acordo: 'Acordo', homenagem: 'Homenagem' };

export function Marcas41({ vida, agir, t }: { vida: Vida; agir: Agir; t: Torcida40 }) {
  const x = t41De(vida, t);
  const ano = anoDe(vida.t);
  const reg = regimeTorcida41(ano, t.pais);
  const afastado = t.banidoAte !== undefined && vida.t < t.banidoAte;
  return (
    <div className="tor41">
      <section className="fin41__regime" aria-labelledby="tor41-lei">
        <h4 id="tor41-lei">{reg.nome}</h4>
        <p className="nota">{reg.texto}</p>
        {afastado && <p className="fin41__julgamento fin41__julgamento--ruim">Você está afastado dos estádios até {Math.floor(t.banidoAte! / 12)}.</p>}
        {(afastado || grupoBanido41(vida, x)) && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'advogado' })}>Recorrer com advogado · {dinheiro(precoAdvogado41(vida))}</BotaoAcao>}
        {t.cargo === 5 && reg.civil && x.cadastro === undefined && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'cadastrar' })}>Cadastrar os integrantes (a lei pede)</BotaoAcao>}
        {x.cadastro !== undefined && <p className="nota">Integrantes cadastrados desde {x.cadastro}.</p>}
      </section>
      <section aria-labelledby="tor60-brigas" data-brigas60={(x.brigas60 ?? []).length}>
        <h4 id="tor60-brigas">As brigas</h4>
        {!(x.brigas60 ?? []).length ? <p className="nota">Nenhuma briga contada até agora.</p> : (
          <ul className="tor60__brigas">
            {(x.brigas60 ?? []).slice().reverse().map((b, k) => (
              <li key={k} className={`tor60__briga tor60__briga--${b.vencedor}`}>
                <details>
                  <summary><span>{b.ano}</span> <b>{cap(NOME_DO_COMECO60[b.tipo])}</b>{b.contra ? ` · ${b.contra}` : ''} · {b.vencedor === 'nos' ? 'a torcida levou a melhor' : b.vencedor === 'eles' ? 'a torcida levou a pior' : 'sem vencedor'}</summary>
                  <p className="nota">{linhaDaBriga60(b)} Eram {b.nossos} de vocês e {b.deles} do outro lado.</p>
                  <p>{b.texto}</p>
                </details>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section aria-labelledby="tor41-marcas">
        <h4 id="tor41-marcas">O que ficou</h4>
        {!x.marcas.length ? <p className="nota">Nenhuma marca: nem lesão, nem delegacia, nem processo.</p> : (
          <ul className="socio41__hist">{x.marcas.slice().reverse().map((m, k) => <li key={k}><span>{m.ano}</span><b>{NOME_MARCA[m.tipo]}</b> · {m.texto}{m.ate ? ` (até ${m.ate})` : ''}{m.valor ? ` · ${dinheiro(m.valor)}` : ''}</li>)}</ul>
        )}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ a campanha */

export function Campanha41({ vida, agir, t }: { vida: Vida; agir: Agir; t: Torcida40 }) {
  const x = t41De(vida, t);
  const ano = anoDe(vida.t);
  if (t.cargo !== 4) return null;
  const e = x.eleicao?.ano === ano ? x.eleicao : undefined;
  return (
    <section className="tor41__campanha" aria-labelledby="tor41-camp">
      <h4 id="tor41-camp">A campanha para a presidência</h4>
      {!anoDeEleicao41(ano) ? <p className="nota">A eleição da torcida é nos anos pares. A próxima é em {ano + 1}: até lá, trabalhe as alas.</p> : (
        <>
          <p className="nota">{e ? `Contra a chapa de ${e.rival} · a sua campanha soma ${e.pontos} pontos.` : 'Ano de eleição. Monte a campanha antes de disputar: as alas votam, e cada uma pesa pelo tamanho.'} O apoio das alas hoje: {Math.round(apoioDasAlas41(x) * 100)}%.</p>
          <div className="grupo-acoes grupo-acoes--linha">
            {(Object.keys(NOMES_CAMPANHA41) as (keyof typeof NOMES_CAMPANHA41)[]).map(m => (
              <BotaoAcao key={m} vida={vida} agir={agir} acao={P({ o: 'torcida41', acao: 'campanha', modo: m })} variante="discreto">{NOMES_CAMPANHA41[m]}{m === 'promessa' ? ` · ${dinheiro(precoPromessa41(vida))}` : ''}</BotaoAcao>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
