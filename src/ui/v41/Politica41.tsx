/**
 * VIDA 41 · a política além do voto, na tela: o partido (fundar, a clandestinidade, as assinaturas, o mapa dos estados,
 * a bancada no plenário), a direção, o mandato por dentro, o governo, a Mesa, o STF e as pesquisas.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Prioridade, Vida } from '../../motor/tipos';
import { BotaoAcao, Subnav } from '../comum';
import { anoDe } from '../../motor/tempo';
import { dinheiro, ge } from '../../motor/texto';
import { paisDaVida } from '../../motor/mundo/vida';
import { partidoDe } from '../../motor/dados/partidos';
import { NOME_PRIORIDADE, PRIORIDADES, partidosDoPais } from '../../motor/sistemas/politica';
import { NIVEIS_INTERNOS41, NOMES_ACOES_PARTIDO41, nivelInterno41, precoColetores41, precoFundacao41, regimePartidario41, type AcaoPartido41 } from '../../motor/v41/politica/partido41';
import { CASA41, casaDoMandato41, cotacaoStf41, nomeDoGoverno41, podeSerIndicadoStf41 } from '../../motor/v41/politica/poder41';
import { ETAPAS_PROJETO41, TEMAS_CPI, precoPesquisa41, temCadeira41 } from '../../motor/v41/politica/mandato41';
import { Hemiciclo41 } from './Hemiciclo41';
import { AUDIENCIA53, EQUIPE53, acoesDaPasta53, chanceDaAcao53, ondeDo53 } from '../../motor/v53/politica/pastas53';
import { ACOES_DENTRO53, alas53, leituraDaAla53 } from '../../motor/v53/politica/partido53';
import './vida41.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
type Parte = 'partido' | 'direcao' | 'mandato' | 'governo' | 'mesa' | 'stf' | 'pesquisas';

/* ------------------------------------------------------------------ o mapa dos estados */

const UFS: [string, number, number][] = [
  ['RR', 2, 0], ['AP', 4, 0], ['AM', 1, 1], ['PA', 3, 1], ['MA', 4, 1], ['CE', 5, 1], ['RN', 6, 1],
  ['AC', 0, 2], ['RO', 1, 2], ['MT', 2, 2], ['TO', 3, 2], ['PI', 4, 2], ['PE', 5, 2], ['PB', 6, 2],
  ['MS', 2, 3], ['GO', 3, 3], ['DF', 4, 3], ['BA', 5, 3], ['AL', 6, 3], ['SP', 3, 4], ['MG', 4, 4], ['ES', 5, 4], ['SE', 6, 4],
  ['PR', 3, 5], ['RJ', 5, 5], ['SC', 3, 6], ['RS', 3, 7]
];
const ORDEM_POP = ['SP', 'MG', 'RJ', 'BA', 'PR', 'RS', 'PE', 'CE', 'PA', 'SC', 'GO', 'MA', 'AM', 'ES', 'PB', 'RN', 'MT', 'AL', 'PI', 'DF', 'MS', 'SE', 'RO', 'TO', 'AC', 'AP', 'RR'];
/** O mapa em ladrilhos: os estados onde o partido chegou (pela ordem da população), em destaque. */
export function MapaEstados41({ n, rotulo }: { n: number; rotulo: string }) {
  const tem = new Set(ORDEM_POP.slice(0, n));
  return (
    <figure className="mapa41">
      <svg viewBox="0 0 140 165" role="img" aria-label={`${rotulo}: ${n} de 27 estados (${ORDEM_POP.slice(0, n).join(', ') || 'nenhum'})`}>
        {UFS.map(([uf, c, l]) => (
          <g key={uf}>
            <rect x={c * 19 + 3} y={l * 20 + 3} width="17" height="18" rx="3" fill={tem.has(uf) ? 'var(--tom)' : 'var(--bg-inset)'} stroke="var(--fio)" />
            <text x={c * 19 + 11.5} y={l * 20 + 15.5} textAnchor="middle" fontSize="6.5" fill="var(--tinta)">{uf}</text>
          </g>
        ))}
      </svg>
    </figure>
  );
}

/* ------------------------------------------------------------------ o gráfico das pesquisas */

const CORRIDA41: Record<string, string> = { vereador: 'para vereador', prefeito: 'para prefeito', deputado_estadual: 'para deputado estadual', deputado_federal: 'para deputado federal', senador: 'para o Senado', governador: 'para governador', presidente: 'para presidente' };

export function GraficoPesquisas41({ pontos: todos }: { pontos: { t: number; voce: number; lider: number; cargo: string }[] }) {
  if (todos.length < 1) return <p className="nota">Nenhuma pesquisa encomendada ainda.</p>;
  // Só a corrida da pesquisa mais recente: a de vereador e a de deputado não são a mesma linha.
  const corrida = todos[todos.length - 1].cargo;
  const pontos = todos.filter(p => p.cargo === corrida);
  const w = 300, h = 120, pad = 22;
  const xs = (i: number) => pad + (pontos.length === 1 ? (w - 2 * pad) / 2 : (i * (w - 2 * pad)) / (pontos.length - 1));
  const ys = (y: number) => h - pad - (y / 100) * (h - 2 * pad);
  const linha = (k: 'voce' | 'lider') => pontos.map((p, i) => `${i ? 'L' : 'M'}${xs(i).toFixed(1)} ${ys(p[k]).toFixed(1)}`).join(' ');
  const maj = pontos.some(p => p.lider !== 50);
  const ult = pontos[pontos.length - 1];
  return (
    <figure className="pesq41">
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Pesquisas: ${pontos.map(p => `${anoDe(p.t)} ${p.voce}%`).join('; ')}`}>
        {[0, 25, 50, 75, 100].map(y => <g key={y}><line x1={pad} x2={w - pad} y1={ys(y)} y2={ys(y)} stroke="var(--fio)" strokeWidth="0.5" /><text x={pad - 4} y={ys(y) + 3} fontSize="7" textAnchor="end" fill="var(--tinta-2)">{y}</text></g>)}
        {maj && <path d={linha('lider')} fill="none" stroke="var(--tinta-2)" strokeWidth="1.5" strokeDasharray="4 3" />}
        <path d={linha('voce')} fill="none" stroke="var(--acao)" strokeWidth="2" />
        {pontos.map((p, i) => <circle key={i} cx={xs(i)} cy={ys(p.voce)} r="2.5" fill="var(--acao)" />)}
        <text x={xs(pontos.length - 1)} y={ys(ult.voce) - 6} fontSize="8" textAnchor="middle" fill="var(--tinta)">{ult.voce}%</text>
      </svg>
      <figcaption className="hemi41__legenda"><span><i style={{ background: 'var(--acao)' }} />{maj ? 'Você (intenção de voto' : 'Você (chance de se eleger'} {CORRIDA41[corrida] ?? ''})</span>{maj && <span><i style={{ background: 'var(--tinta-2)' }} />O primeiro colocado</span>}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ o partido */

function Fundar({ vida, agir }: { vida: Vida; agir: Agir }) {
  const [sigla, setSigla] = useState('');
  const [nome, setNome] = useState('');
  const [bandeira, setBandeira] = useState<Prioridade>('educacao');
  const [comunista, setComunista] = useState(false);
  const a = anoDe(vida.t);
  const pais = paisDaVida(vida);
  const reg = regimePartidario41(a, pais, comunista);
  return (
    <section className="pol41__bloco" aria-labelledby="pol41-fundar">
      <h4 id="pol41-fundar">Fundar um partido</h4>
      <p className="nota"><b>{reg.nome}.</b> {reg.texto}</p>
      {reg.risco && <p className="fin41__julgamento fin41__julgamento--ruim" role="note">O risco: {reg.risco}</p>}
      <div className="pol41__form">
        <label className="campo"><span className="campo__rotulo">Sigla</span><input value={sigla} maxLength={12} onChange={e => setSigla(e.target.value.toUpperCase().replace(/[^A-ZÀ-Ú0-9]/g, ''))} /></label>
        <label className="campo"><span className="campo__rotulo">Nome</span><input value={nome} maxLength={60} onChange={e => setNome(e.target.value)} /></label>
        <label className="campo"><span className="campo__rotulo">Bandeira</span>
          <select value={bandeira} onChange={e => setBandeira(e.target.value as Prioridade)}>{PRIORIDADES.map(p => <option key={p} value={p}>{NOME_PRIORIDADE[p]}</option>)}</select>
        </label>
        {pais === 'BR' && a < 1985 && a >= 1947 && <label className="pol41__check"><input type="checkbox" checked={comunista} onChange={e => setComunista(e.target.checked)} /> Partido comunista (ilegal de 1947 a 1985)</label>}
      </div>
      <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'partido41', acao: 'fundar', sigla, nome, bandeira, comunista: comunista || undefined })} variante="principal">{reg.id === 'clandestino' ? 'Fundar na clandestinidade' : `Fundar · ${dinheiro(precoFundacao41(vida))}`}</BotaoAcao>
    </section>
  );
}

function Partido({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x = vida.pol41;
  const p = x?.partido;
  const pais = paisDaVida(vida);
  const outros = partidosDoPais(pais).filter(s => s !== p?.sigla).slice(0, 40);
  const [com, setCom] = useState(outros[0] ?? '');
  if (!p || ['extinto', 'fundido'].includes(p.fase)) return <>{p?.fim && <p className="nota">{p.nome} ({p.sigla}): {p.fim.como} em {p.fim.ano}.</p>}<Fundar vida={vida} agir={agir} /></>;
  const a = anoDe(vida.t);
  const reg = regimePartidario41(a, pais, p.comunista);
  const A = (acao: AcaoPartido41, extra?: Record<string, unknown>) => P({ o: 'partido41', acao, ...extra });
  const botoes = (lista: AcaoPartido41[]) => <div className="grupo-acoes grupo-acoes--linha">{lista.map(k => <BotaoAcao key={k} vida={vida} agir={agir} acao={A(k)} variante="secundario" ocultarImpossivel>{NOMES_ACOES_PARTIDO41[k]}{k === 'coletar_pagos' ? ` · ${dinheiro(precoColetores41(vida))}` : ''}</BotaoAcao>)}</div>;
  const total = a >= 1995 ? 513 : 487;
  const base = Math.round((total - p.bancada.federal) * 0.55);
  return (
    <div className="pol41">
      <header className="pol41__cab">
        <strong className="pol41__sigla">{p.sigla}</strong>
        <div>
          <p className="carreira-especial__nome">{p.nome}</p>
          <p className="nota">{p.fase === 'clandestino' ? 'Na clandestinidade' : p.fase === 'formacao' ? 'Em formação' : 'Registrado'} · fundado em {anoDe(p.tFundacao)} · bandeira: {NOME_PRIORIDADE[p.bandeira].toLowerCase()} · {p.presidente ? `presidido por ${p.presidente}` : 'você preside'}</p>
        </div>
      </header>
      <p className="socio41__numeros">
        <span>{p.fase === 'clandestino' ? 'Militantes' : 'Filiados'} <b>{p.filiados.toLocaleString('pt-BR')}</b></span>
        <span>Unidade <b>{p.unidade}</b></span>
        {p.fase === 'clandestino' && <span>Exposição à polícia <b className={p.exposicao >= 50 ? 'fin41__previa--ruim' : undefined}>{p.exposicao}</b></span>}
        {p.fase === 'registrado' && <span>Bancada <b>{p.bancada.federal} dep. federais · {p.bancada.senado} senadores · {p.bancada.estadual} estaduais · {p.bancada.vereadores} vereadores · {p.bancada.prefeitos} prefeitos</b></span>}
        {p.votos !== undefined && <span>Última eleição <b>{p.votos}% para a Câmara</b></span>}
        {!!p.fundo && <span>Fundo partidário <b>{dinheiro(p.fundo)}</b></span>}
      </p>
      {p.fase === 'clandestino' && (
        <section className="pol41__bloco">
          <p className="nota"><b>{reg.nome}.</b> {reg.texto}</p>
          {reg.risco && <p className="fin41__julgamento fin41__julgamento--ruim">O risco, por ano: {Math.round(Math.min(70, (4 + p.exposicao / 1.8) * (pais === 'BR' && a >= 1969 && a <= 1974 ? 1.6 : 1)))}% de a repressão chegar. {reg.risco}</p>}
          {x?.ameaca?.ano === a && (
            <div className="socio41__convite" role="alert">
              <strong>{x.ameaca.grave ? 'Prenderam você e soltaram: estão de olho.' : 'O seu nome apareceu numa lista.'}</strong>
              <div className="grupo-acoes grupo-acoes--linha">
                <BotaoAcao vida={vida} agir={agir} acao={A('ficar')}>Ficar e continuar</BotaoAcao>
                <BotaoAcao vida={vida} agir={agir} acao={A('exilio')} variante="perigo">Sair do país (o exílio)</BotaoAcao>
              </div>
            </div>
          )}
          {botoes(['celula', 'jornal', 'cautela', 'frente', 'legalizar'])}
        </section>
      )}
      {p.fase === 'formacao' && (
        <section className="pol41__bloco">
          <p className="nota"><b>{reg.nome}.</b> {reg.texto}</p>
          <div className="fin41__barra" role="img" aria-label={`Assinaturas: ${p.assinaturas} de ${reg.assinaturas ?? 0}`}><i style={{ width: `${Math.min(100, p.assinaturas / Math.max(1, reg.assinaturas ?? 1) * 100)}%` }} /></div>
          <p className="fin41__leg"><span>{p.assinaturas.toLocaleString('pt-BR')} de {(reg.assinaturas ?? 0).toLocaleString('pt-BR')} assinaturas</span><span>{p.estados} de {reg.estados ?? 1} estados{p.prazoAte ? ` · prazo: ${p.prazoAte}` : ''}</span></p>
          {pais === 'BR' && <MapaEstados41 n={p.estados} rotulo="Estados com assinaturas" />}
          {botoes(['coletar_rua', 'coletar_redes', 'coletar_aliados', 'coletar_pagos', 'registrar'])}
        </section>
      )}
      {p.fase === 'registrado' && (
        <>
          <div className="pol41__visuais">
            {pais === 'BR' && <MapaEstados41 n={p.diretorios} rotulo="Estados com diretório" />}
            <Hemiciclo41 rotulo="A Câmara dos Deputados" bancadas={[{ id: 'voce', nome: p.sigla, cadeiras: p.bancada.federal, cor: 'var(--acao)', voce: p.bancada.federal > 0 }, { id: 'base', nome: 'Os outros partidos da base', cadeiras: base, cor: 'var(--bom)' }, { id: 'op', nome: 'Os outros da oposição', cadeiras: total - p.bancada.federal - base, cor: 'var(--ruim)' }]} />
          </div>
          {p.barreira && <p className={p.barreira.passou ? 'nota' : 'fin41__julgamento fin41__julgamento--ruim'}>Cláusula de barreira de {p.barreira.ano} (EC 97/2017): exigia {p.barreira.exigido}% — {p.barreira.passou ? 'passou' : 'não passou: sem fundo partidário e sem tempo de TV'}.</p>}
          {p.federacao && p.federacao.ate >= a && <p className="nota">Federado com {partidoDe(p.federacao.com)?.chamado ?? p.federacao.com} até {p.federacao.ate}.</p>}
          {botoes(['diretorio', 'filiar', 'formar_quadros', 'expulsar', 'reunificar', 'passar_presidencia'])}
          <div className="grupo-acoes grupo-acoes--linha">
            <label className="campo"><span className="campo__rotulo">Outro partido</span><select value={com} onChange={e => setCom(e.target.value)}>{outros.map(s => <option key={s} value={s}>{partidoDe(s)?.chamado ?? s}</option>)}</select></label>
            <BotaoAcao vida={vida} agir={agir} acao={A('federar', { com })} variante="discreto" ocultarImpossivel>Federar (4 anos)</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={A('fundir', { com })} variante="discreto">Fundir (o partido acaba)</BotaoAcao>
          </div>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ a direção */

function Direcao({ vida, agir }: { vida: Vida; agir: Agir }) {
  const n = nivelInterno41(vida);
  const sigla = vida.caminhos.politica?.partido;
  return (
    <section className="pol41__bloco">
      <p className="nota">{sigla ? `Na direção ${partidoDe(sigla) ? `do ${partidoDe(sigla)!.chamado}` : 'do partido'}: a convenção é uma vez por ano. Pesam os anos de filiação, as campanhas, os mandatos e o nome.` : 'Sem partido, sem direção partidária.'}</p>
      <ol className="socio41__degraus" aria-label="A direção partidária">{NIVEIS_INTERNOS41.map((c, k) => <li key={c} className={k <= n ? 'socio41__degrau socio41__degrau--feito' : 'socio41__degrau'} aria-current={k === n ? 'step' : undefined}>{c}</li>)}</ol>
      <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'partido41', acao: 'disputar_interno' })}>Disputar o próximo cargo na convenção</BotaoAcao>
      {sigla && <PorDentro53 vida={vida} agir={agir} />}
    </section>
  );
}

/** VIDA 53 · Fase 4: o partido por dentro — as alas (o que pensam de você, em palavras) e o que cada degrau pode fazer. */
function PorDentro53({ vida, agir }: { vida: Vida; agir: Agir }) {
  // As alas são criadas na primeira vez que se olha (numa cópia: a vida da tela não muda por isso).
  const alas = alas53(structuredClone(vida));
  const [ala, setAla] = useState<string>(alas[0]?.id ?? '');
  const [com, setCom] = useState<string>('');
  const D = (op: Record<string, unknown>) => P({ o: 'partido53', ...op });
  const outros = partidosDoPais(paisDaVida(vida)).filter(s => s !== vida.caminhos.politica?.partido);
  const B = (k: keyof typeof ACOES_DENTRO53, op: Record<string, unknown>) => (
    <BotaoAcao key={k} vida={vida} agir={agir} acao={D({ acao: k, ...op })} variante="secundario" ocultarImpossivel>{ACOES_DENTRO53[k].nome}<small className="pol41__efeito"> {ACOES_DENTRO53[k].sobre}</small></BotaoAcao>
  );
  if (!alas.length) return null;
  return (
    <>
      <h4>O partido por dentro</h4>
      <ul className="pol41__alas">
        {alas.map(a => <li key={a.id}><strong>{a.nome.replace(/^./, c => c.toUpperCase())}</strong> · {a.tamanho}% do partido · líder: {a.lider} · <em>{leituraDaAla53(a)}</em></li>)}
      </ul>
      <label className="campo">Com qual ala <select value={ala} onChange={e => setAla(e.target.value)}>{alas.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}</select></label>
      <div className="grupo-acoes">
        {B('campanha_convencao', { ala })}
        {B('panfletar', {})}
        {B('nucleo', { ala })}
        {B('formar_base', {})}
        {B('organizar_diretorio', {})}
        {B('filiar_gente', { ala })}
        {B('dividir_fundo', { ala })}
        {B('expulsar_infiel', {})}
        {B('acordo', {})}
      </div>
      <div className="grupo-acoes">
        {(['fieis', 'puxadores', 'renovacao'] as const).map(c => <BotaoAcao key={c} vida={vida} agir={agir} acao={D({ acao: 'escolher_candidatos', criterio: c })} variante="secundario" ocultarImpossivel>{c === 'fieis' ? 'Chapa dos fiéis do partido' : c === 'puxadores' ? 'Chapa com puxadores de voto' : 'Chapa de renovação'}<small className="pol41__efeito"> {c === 'fieis' ? 'As alas se sentem lembradas; a chapa elege menos.' : c === 'puxadores' ? 'Mais cadeiras; os históricos chamam de aluguel de legenda.' : 'A ala jovem comemora; os históricos se sentem empurrados.'}</small></BotaoAcao>)}
      </div>
      {outros.length > 0 && (
        <div className="grupo-acoes grupo-acoes--linha">
          <label className="campo">Coligação com <select value={com} onChange={e => setCom(e.target.value)}><option value="">—</option>{outros.map(s => <option key={s} value={s}>{partidoDe(s)?.chamado ?? s}</option>)}</select></label>
          {com && B('coligacao', { com })}
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ o mandato */

function Mandato({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x = vida.pol41;
  const [tema, setTema] = useState<Prioridade>(vida.caminhos.politica?.prioridade ?? 'educacao');
  const [cpi, setCpi] = useState<string>(TEMAS_CPI[0]);
  const M = (op: Record<string, unknown>) => P({ o: 'mandato41', ...op });
  if (!vida.caminhos.politica?.mandato) return <p className="nota">Projetos, CPI e emendas são de quem tem mandato na casa.</p>;
  return (
    <div className="pol41">
      <section className="pol41__bloco">
        <h4>O seu lado {x?.lado ? `· ${x.lado === 'base' ? 'base do governo' : x.lado === 'oposicao' ? 'oposição' : 'independente'}` : ''}</h4>
        <div className="grupo-acoes grupo-acoes--linha">{(['base', 'independente', 'oposicao'] as const).map(l => <BotaoAcao key={l} vida={vida} agir={agir} acao={M({ acao: 'lado', lado: l })} variante={x?.lado === l ? 'principal' : 'discreto'} ocultarImpossivel>{l === 'base' ? 'Base do governo' : l === 'oposicao' ? 'Oposição' : 'Independente'}</BotaoAcao>)}</div>
      </section>
      {!temCadeira41(vida) ? <p className="nota">Licenciado para o governo: o suplente está na cadeira.</p> : (
        <>
          <section className="pol41__bloco">
            <h4>Os projetos</h4>
            <ul className="pol41__projetos">
              {(x?.projetos ?? []).slice(0, 8).map(pr => (
                <li key={pr.id} className="pol41__projeto">
                  <strong>{pr.titulo}</strong>
                  <ol className="tor41__etapas">{ETAPAS_PROJETO41.map((e, k) => <li key={e} className={k < pr.etapa ? 'tor41__etapa tor41__etapa--feita' : k === pr.etapa && !pr.resultado ? 'tor41__etapa tor41__etapa--agora' : 'tor41__etapa'}>{e}</li>)}</ol>
                  {pr.resultado ? <span className={pr.resultado === 'sancionado' ? 'nota' : 'nota fin41__previa--ruim'}>{pr.resultado === 'sancionado' ? `Virou lei em ${pr.ano}` : pr.resultado === 'vetado' ? `Vetado em ${pr.ano}` : `Arquivado em ${pr.ano}`}</span> : (
                    <div className="grupo-acoes grupo-acoes--linha">
                      <BotaoAcao vida={vida} agir={agir} acao={M({ acao: 'articular', id: pr.id })} variante="discreto">Articular</BotaoAcao>
                      <BotaoAcao vida={vida} agir={agir} acao={M({ acao: 'urgencia', id: pr.id })} variante="discreto" ocultarImpossivel>Pedir urgência</BotaoAcao>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <div className="grupo-acoes grupo-acoes--linha">
              <label className="campo"><span className="campo__rotulo">Tema</span><select value={tema} onChange={e => setTema(e.target.value as Prioridade)}>{PRIORIDADES.map(p => <option key={p} value={p}>{NOME_PRIORIDADE[p]}</option>)}</select></label>
              <BotaoAcao vida={vida} agir={agir} acao={M({ acao: 'apresentar', tema })}>Apresentar um projeto</BotaoAcao>
            </div>
          </section>
          <section className="pol41__bloco">
            <h4>CPI</h4>
            {x?.cpi && <p className="nota">Sobre {x.cpi.tema}: {x.cpi.fase === 'coleta' ? `${x.cpi.assinaturas} de ${x.cpi.precisa} assinaturas (um terço da casa)` : x.cpi.fase === 'instalada' ? `instalada${x.cpi.voceRelator ? ', com você na relatoria' : ''}` : x.cpi.fase === 'relatorio' ? 'relatório entregue' : 'engavetada pela presidência da casa'}.</p>}
            <div className="grupo-acoes grupo-acoes--linha">
              <label className="campo"><span className="campo__rotulo">Tema</span><select value={cpi} onChange={e => setCpi(e.target.value)}>{TEMAS_CPI.map(t => <option key={t} value={t}>{t}</option>)}</select></label>
              <BotaoAcao vida={vida} agir={agir} acao={M({ acao: 'cpi', tema: cpi })} ocultarImpossivel>Pedir a CPI</BotaoAcao>
              <BotaoAcao vida={vida} agir={agir} acao={M({ acao: 'cpi_assinaturas' })} variante="discreto" ocultarImpossivel>Colher assinaturas</BotaoAcao>
            </div>
          </section>
          <section className="pol41__bloco">
            <h4>Emenda ao orçamento {anoDe(vida.t) >= 2015 ? '(impositiva desde 2015)' : '(depende de o governo liberar)'}</h4>
            <div className="grupo-acoes grupo-acoes--linha">
              <BotaoAcao vida={vida} agir={agir} acao={M({ acao: 'emenda', destino: 'saude' })} variante="discreto">Para a saúde</BotaoAcao>
              <BotaoAcao vida={vida} agir={agir} acao={M({ acao: 'emenda', destino: 'obra' })} variante="discreto">Para uma obra parada</BotaoAcao>
              <BotaoAcao vida={vida} agir={agir} acao={M({ acao: 'emenda', destino: 'base' })} variante="discreto">Para os seus redutos</BotaoAcao>
            </div>
            {(x?.emendas?.length ?? 0) > 0 && <p className="nota">Já destinadas: {x!.emendas!.slice(0, 4).map(e => `${e.ano}, ${(e.valor / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mi`).join(' · ')}.</p>}
          </section>
          <section className="pol41__bloco">
            <h4>O gabinete {x?.gabinete ? `· chefiado por ${x.gabinete.chefe}` : ''}</h4>
            <div className="grupo-acoes grupo-acoes--linha">
              <BotaoAcao vida={vida} agir={agir} acao={M({ acao: 'gabinete', perfil: 'tecnico' })} variante="discreto">Chefe de gabinete técnico</BotaoAcao>
              <BotaoAcao vida={vida} agir={agir} acao={M({ acao: 'gabinete', perfil: 'politico' })} variante="discreto">Chefe de gabinete político</BotaoAcao>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ o governo */

function Governo({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x = vida.pol41;
  const g = x?.governo;
  const a = anoDe(vida.t);
  const G = (op: Record<string, unknown>) => P({ o: 'poder41', ...op });
  return (
    <div className="pol41">
      {x?.convite?.ano === a && (
        <div className="socio41__convite" role="status">
          <strong>Convite: {nomeDoGoverno41(x.convite, ge(vida))}, de {x.convite.quem}</strong>
          <div className="grupo-acoes grupo-acoes--linha"><BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'aceitar_governo' })}>Aceitar</BotaoAcao><BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'recusar_governo' })} variante="discreto">Recusar</BotaoAcao></div>
        </div>
      )}
      {g ? (
        <section className="pol41__bloco">
          <h4>{nomeDoGoverno41(g, ge(vida)).replace(/^./, c => c.toUpperCase())} desde {anoDe(g.desde)}</h4>
          <p className="socio41__numeros"><span>Entregas <b>{g.entregas}</b></span><span>Verba <b>{g.verba}</b></span><span>Confiança de quem nomeou <b className={g.confianca < 40 ? 'fin41__previa--ruim' : undefined}>{g.confianca}</b></span>{g.licencaDoMandato && <span>Mandato <b>licenciado</b></span>}</p>
          {g.crise?.ano === a && (
            <div className="socio41__convite" role="alert">
              <strong>{g.crise.titulo}</strong><p className="nota">{g.crise.texto}</p>
              <div className="grupo-acoes grupo-acoes--linha">{g.crise.opcoes.map(o => <BotaoAcao key={o.id} vida={vida} agir={agir} acao={G({ acao: 'crise', opcao: o.id })}>{o.nome}{o.sobre && <small className="pol41__efeito"> {o.sobre}</small>}</BotaoAcao>)}</div>
            </div>
          )}
          {/* VIDA 53 · Fase 4: o que é próprio da pasta — as ações (com a verba e a chance ditas antes), a equipe, a audiência. */}
          <h4>A pasta de {g.pasta}</h4>
          <div className="grupo-acoes">
            {acoesDaPasta53(g, a).map(x => (
              <BotaoAcao key={x.id} vida={vida} agir={agir} acao={P({ o: 'pasta53', acao: 'agir', id: x.id })}>
                {x.nome}<small className="pol41__efeito"> {x.sobre} Verba: {x.verba}. Chance de dar certo: {Math.round(chanceDaAcao53(g, x) * 100)}%.</small>
              </BotaoAcao>
            ))}
          </div>
          {!g.equipe53 ? (
            <>
              <h4>O secretário executivo</h4>
              <div className="grupo-acoes">{(['tecnico', 'partido', 'aliado'] as const).map(k => <BotaoAcao key={k} vida={vida} agir={agir} acao={P({ o: 'pasta53', acao: 'equipe', escolha: k })} variante="secundario">{EQUIPE53[k].nome}<small className="pol41__efeito"> {EQUIPE53[k].sobre}</small></BotaoAcao>)}</div>
            </>
          ) : <p className="nota">Secretário executivo: {EQUIPE53[g.equipe53].nome.toLowerCase()}.</p>}
          <h4>Audiência em {ondeDo53(g.nivel).casa}</h4>
          <div className="grupo-acoes">{(['preparada', 'confronto', 'evasiva'] as const).map(k => <BotaoAcao key={k} vida={vida} agir={agir} acao={P({ o: 'pasta53', acao: 'audiencia', postura: k })} variante="secundario" ocultarImpossivel>{AUDIENCIA53[k].nome}<small className="pol41__efeito"> {AUDIENCIA53[k].sobre}</small></BotaoAcao>)}</div>
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'programa' })}>Tocar o programa da pasta</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'verba' })} variante="secundario">Brigar por verba</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'deixar_governo' })} variante="discreto">Deixar o cargo</BotaoAcao>
          </div>
        </section>
      ) : (
        <section className="pol41__bloco">
          <p className="nota">Ministro (CF, art. 87: maior de 21 anos) ou secretário: quem nomeia é quem governa. Deputado e senador se licenciam e o mandato fica (CF, art. 56); prefeito, governador e presidente não são nomeados.</p>
          <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'pedir_cargo' })}>Pedir uma pasta ao governo</BotaoAcao>
        </section>
      )}
      {(x?.exGoverno?.length ?? 0) > 0 && <p className="nota">Já foi: {x!.exGoverno!.map(e => `${nomeDoGoverno41(e, ge(vida))} (até ${e.ate})`).join('; ')}.</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ a Mesa */

function Mesa({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x = vida.pol41;
  const a = anoDe(vida.t);
  const casa = casaDoMandato41(vida.caminhos.politica?.mandato?.cargo);
  const G = (op: Record<string, unknown>) => P({ o: 'poder41', ...op });
  const cm = x?.campanhaMesa?.ano === a ? x.campanhaMesa : undefined;
  if (!casa && !x?.mesa) return <p className="nota">A presidência da casa é disputada por quem tem cadeira nela (vereador, deputado, senador).</p>;
  return (
    <div className="pol41">
      {x?.mesa && x.mesa.fim >= a ? (
        <section className="pol41__bloco">
          <h4>Você preside {CASA41[x.mesa.casa].nome} ({x.mesa.inicio}–{x.mesa.fim})</h4>
          <p className="nota">A pauta é sua: o que vai a voto, quando; as CPIs que se instalam; os projetos do governo que andam ou dormem.</p>
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'pautar_governo' })}>Pautar a agenda do governo</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'engavetar' })} variante="secundario">Engavetar um projeto do governo</BotaoAcao>
          </div>
        </section>
      ) : cm ? (
        <section className="pol41__bloco">
          <h4>A eleição para a presidência d{CASA41[cm.casa].nome.startsWith('o ') ? 'o' : 'a'} {CASA41[cm.casa].nome.replace(/^(a|o) /, '')}</h4>
          <Hemiciclo41 rotulo={`Os votos: ${cm.votos} de ${cm.precisa} necessários`} bancadas={[{ id: 'voce', nome: 'Com você', cadeiras: cm.votos, cor: 'var(--acao)', voce: true }, { id: 'ind', nome: 'Indecisos', cadeiras: Math.round((cm.total - cm.votos) * 0.4), cor: 'var(--neutro-3)' }, { id: 'adv', nome: `Com ${cm.adversario}`, cadeiras: cm.total - cm.votos - Math.round((cm.total - cm.votos) * 0.4), cor: 'var(--ruim)' }]} />
          <div className="grupo-acoes grupo-acoes--linha">
            {(['mesa_bancadas', 'mesa_governo', 'mesa_cargos', 'mesa_pauta'] as const).map(k => <BotaoAcao key={k} vida={vida} agir={agir} acao={G({ acao: k })} variante="secundario" ocultarImpossivel>{{ mesa_bancadas: 'Conversar com as bancadas', mesa_governo: 'Buscar o apoio do governo', mesa_cargos: 'Oferecer cargos na Mesa e nas comissões', mesa_pauta: 'Prometer pautar os projetos de cada grupo' }[k]}</BotaoAcao>)}
            <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'mesa_votacao' })} variante="principal">Ir a voto</BotaoAcao>
          </div>
        </section>
      ) : (
        <section className="pol41__bloco">
          <p className="nota">A Mesa se elege a cada dois anos (nos anos ímpares), por maioria absoluta. Não se reelege na eleição seguinte dentro da mesma legislatura (CF, art. 57, §4º).</p>
          <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'mesa_candidatar' })}>Lançar candidatura à presidência da casa</BotaoAcao>
        </section>
      )}
      {(x?.exMesa?.length ?? 0) > 0 && <p className="nota">Já presidiu: {x!.exMesa!.map(m => `${CASA41[m.casa].nome} (${m.inicio}–${m.fim})`).join('; ')}.</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ o STF */

function Stf({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x = vida.pol41;
  const s = x?.stf;
  const ind = x?.indicacao;
  const a = anoDe(vida.t);
  const G = (op: Record<string, unknown>) => P({ o: 'poder41', ...op });
  const pode = podeSerIndicadoStf41(vida);
  return (
    <div className="pol41">
      <Hemiciclo41 rotulo="O Supremo Tribunal Federal: onze cadeiras" legenda={false} bancadas={[{ id: 'voce', nome: 'Você', cadeiras: s && s.aposentado === undefined ? 1 : 0, cor: 'var(--acao)', voce: true }, { id: 'outros', nome: 'Os outros ministros', cadeiras: s && s.aposentado === undefined ? 10 : 11, cor: 'var(--tinta-2)' }]} />
      {s && s.aposentado === undefined ? (
        <section className="pol41__bloco">
          <h4>Ministro do STF desde {anoDe(s.desde)}{s.presidencia && s.presidencia.fim >= a ? ` · presidente da Corte (${s.presidencia.inicio}–${s.presidencia.fim})` : ''}</h4>
          <p className="socio41__numeros"><span>Prestígio <b>{s.prestigio}</b></span><span>Compulsória <b>{s.aposentaEm}</b></span><span>Votos <b>{s.votos.length}</b></span></p>
          {s.caso?.ano === a && (
            <div className="socio41__convite">
              <strong>Em pauta: {s.caso.titulo}</strong><p className="nota">{s.caso.texto}</p>
              <div className="grupo-acoes grupo-acoes--linha">
                <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'stf_votar', voto: 'relator' })}>Acompanhar o relator</BotaoAcao>
                <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'stf_votar', voto: 'divergir' })}>Abrir divergência</BotaoAcao>
                <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'stf_votar', voto: 'vista' })} variante="discreto">Pedir vista</BotaoAcao>
              </div>
            </div>
          )}
          {s.votos.length > 0 && <ul className="socio41__hist">{s.votos.slice(0, 8).map((y, k) => <li key={k}><span>{y.ano}</span>{y.caso}: {y.voto} — {y.resultado}</li>)}</ul>}
          <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'stf_aposentar' })} variante="discreto">Aposentar-se</BotaoAcao>
        </section>
      ) : ind ? (
        <section className="pol41__bloco">
          {ind.etapa === 'convite' ? (
            <><h4>A indicação ao Supremo (vaga de {ind.vaga})</h4><div className="grupo-acoes grupo-acoes--linha"><BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'stf_aceitar' })} variante="principal">Aceitar a indicação</BotaoAcao><BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'stf_recusar' })} variante="discreto">Recusar</BotaoAcao></div></>
          ) : (
            <>
              <h4>A sabatina na CCJ do Senado · pergunta {Math.min(3, ind.respostas.length + 1)} de 3</h4>
              {ind.respostas.length < 3 ? (
                <div className="grupo-acoes grupo-acoes--linha">
                  <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'stf_responder', resposta: 'tecnica' })}>Responder com técnica</BotaoAcao>
                  <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'stf_responder', resposta: 'politica' })}>Responder com política</BotaoAcao>
                  <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'stf_responder', resposta: 'evasiva' })} variante="discreto">Desviar</BotaoAcao>
                </div>
              ) : <BotaoAcao vida={vida} agir={agir} acao={G({ acao: 'stf_votacao' })} variante="principal">A votação no plenário do Senado (41 votos)</BotaoAcao>}
            </>
          )}
        </section>
      ) : (
        <section className="pol41__bloco">
          <p className="nota">Onze ministros, indicados pelo presidente da República e aprovados por maioria absoluta do Senado: notável saber jurídico, reputação ilibada, de 35 a {a >= 2023 ? 70 : 65} anos incompletos. A vaga abre quando um ministro se aposenta (compulsória aos {a >= 2015 ? 75 : 70}).</p>
          <p className="nota">{pode.grau === 'permitido' ? `O seu nome hoje: cotação ${cotacaoStf41(vida)} de 100 (é preciso uns 45 para entrar nas listas).` : pode.motivo}</p>
          {s?.aposentado !== undefined && <p className="nota">Aposentado do STF em {s.aposentado}.</p>}
        </section>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ o painel */

export function Politica41({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x = vida.pol41;
  const noStf = !!x?.stf && x.stf.aposentado === undefined;
  const [parte, setParte] = useState<Parte>(noStf ? 'stf' : 'partido');
  const a = anoDe(vida.t);
  const itens: { id: Parte; rotulo: string; conta?: number }[] = noStf ? [{ id: 'stf', rotulo: 'O Supremo' }] : [
    { id: 'partido', rotulo: x?.partido && !['extinto', 'fundido'].includes(x.partido.fase) ? `O ${x.partido.sigla}` : 'Fundar partido', conta: x?.ameaca?.ano === a ? 1 : 0 },
    { id: 'direcao', rotulo: 'A direção' },
    { id: 'mandato', rotulo: 'O mandato' },
    { id: 'governo', rotulo: 'O governo', conta: (x?.convite?.ano === a ? 1 : 0) + (x?.governo?.crise?.ano === a ? 1 : 0) },
    { id: 'mesa', rotulo: 'A Mesa' },
    { id: 'stf', rotulo: 'O Supremo', conta: x?.indicacao ? 1 : 0 },
    { id: 'pesquisas', rotulo: 'Pesquisas' }
  ];
  const atual = itens.some(i => i.id === parte) ? parte : itens[0].id;
  return (
    <section className="pol41__painel" aria-labelledby="pol41-titulo">
      <h3 id="pol41-titulo" className="subtitulo">Além do voto</h3>
      <Subnav rotulo="Partes da vida política" prefixo="pol41" itens={itens} atual={atual} aoMudar={setParte} />
      <div id="pol41-painel" role="tabpanel" aria-labelledby={`pol41-aba-${atual}`}>
        {atual === 'partido' && <Partido vida={vida} agir={agir} />}
        {atual === 'direcao' && <Direcao vida={vida} agir={agir} />}
        {atual === 'mandato' && <Mandato vida={vida} agir={agir} />}
        {atual === 'governo' && <Governo vida={vida} agir={agir} />}
        {atual === 'mesa' && <Mesa vida={vida} agir={agir} />}
        {atual === 'stf' && <Stf vida={vida} agir={agir} />}
        {atual === 'pesquisas' && (
          <div className="pol41">
            <GraficoPesquisas41 pontos={x?.pesquisas ?? []} />
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'mandato41', acao: 'pesquisa' })}>Encomendar uma pesquisa · {dinheiro(precoPesquisa41(vida))}</BotaoAcao>
          </div>
        )}
      </div>
      {(x?.marcas.length ?? 0) > 0 && (
        <details><summary>O que ficou ({x!.marcas.length})</summary><ul className="socio41__hist">{x!.marcas.slice().reverse().slice(0, 20).map((m, k) => <li key={k}><span>{m.ano}</span>{m.texto}</li>)}</ul></details>
      )}
    </section>
  );
}
export default Politica41;
