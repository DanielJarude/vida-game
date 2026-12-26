/**
 * VIDA 42 · O ARTISTA A FUNDO, na tela: a agenda (as cinco datas do ano, a próxima com as escolhas), o projeto em etapas
 * (o trilho das etapas, as escolhas da época com o custo e o que mexem), o grupo (a banda, a companhia, a editora),
 * a carreira (a escada, o contrato, os fãs, o rival, as regras da época), a mesa e o livro dos anos.
 */
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao, Subnav } from '../comum';
import { dinheiro } from '../../motor/texto';
import { ano42, anoTemporada42, MES42 } from '../../motor/v42/comum42';
import { ROTULO_GRUPO_ARTE42, art42De, artistaAtivo42, escadaDaArte42, escolhasDaData42, nomeDaLinguagem42, publicoDe42, regrasDaArte42, type AcaoGrupoArte42 } from '../../motor/v42/arte/arte42';
import { ETAPAS42, etapasPorAno71, NOME_DO_PROJETO42, custoBase42, etapaAtual42, etapasNoAno42, opcoesDaEtapa42, type Linguagem42 } from '../../motor/v42/arte/projeto42';
import { lancamentos55, viverDaArte55 } from '../../motor/v55/arte/arte55';
import { obraUnica71 } from '../../motor/v53/arte/tiposObra53';
import { projetosPossiveis42 } from '../../motor/v42/arte/arteOps42';
import type { Art42, Projeto42 } from '../../motor/v42/tipos42';
import { Escada42, Grupo42, LinhaDoAno42, Livro42View, Medidor42, Mesa42, P42, cap42, type Agir } from './Comum42';
import './vida42.css';

type Parte = 'agenda' | 'projeto' | 'grupo' | 'carreira' | 'mesa' | 'livro';

const FAIXAS_FAS = [
  { ate: 25, nome: 'poucos', cor: 'var(--tinta-2)' },
  { ate: 50, nome: 'fiéis', cor: 'var(--tom)' },
  { ate: 75, nome: 'apaixonados', cor: 'var(--acao)' },
  { ate: 100, nome: 'devotos', cor: 'var(--bom)' }
];

function Agenda({ vida, agir, x, ling }: { vida: Vida; agir: Agir; x: Art42; ling: Linguagem42 }) {
  const prox = x.datas.find(d => !d.feito);
  const pontos = x.datas.map(d => ({ id: d.id, mes: d.mes, titulo: d.titulo, peso: d.peso, nota: d.feito?.nota, bom: (d.feito?.nota ?? 0) >= 7.5, ruim: d.feito !== undefined && d.feito.nota <= 4.5, simulado: d.feito?.simulado, proximo: d === prox, rotulo: d.peso === 3 ? '★' : '' }));
  return (
    <div>
      <LinhaDoAno42 pontos={pontos} rotulo={`A agenda de ${x.ano}`} />
      <p className="nota42">{ling === 'cena' ? 'Os testes e os momentos do trabalho que marcam o ano. Um teste bom vira proposta de verdade.' : 'As cinco noites que marcam o ano. O resto da agenda acontece sem você precisar decidir.'}</p>
      <ol className="jogos42">
        {x.datas.map(d => (
          <li key={d.id} className={`jogos42__jogo${d === prox ? ' jogos42__jogo--proximo' : ''}${d.feito ? ' jogos42__jogo--feito' : ''}`}>
            <header><span className="jogos42__mes">{MES42[d.mes - 1]}</span><b>{d.titulo}</b><span className="jogos42__tags">{d.peso === 3 && <em>decisiva</em>}</span></header>
            <p className="jogos42__contra">{cap42(d.lugar)}</p>
            {d.feito && <p className="jogos42__feito"><span className="jogos42__nota">nota {d.feito.nota.toFixed(1)}</span>{d.feito.simulado && <small> (sem você decidir)</small>}<br />{d.feito.texto}</p>}
            {d === prox && (
              <div className="jogos42__escolhas">
                {escolhasDaData42(ling, d).map(o => <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'arte42', acao: 'data', id: d.id, escolha: o.id })}>{o.rotulo}<small className="mesa42__efeito">{o.sobre}</small></BotaoAcao>)}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** O trilho do projeto: cada etapa um marco; as feitas cheias, com a escolha embaixo. */
function Trilho42({ p }: { p: Projeto42 }) {
  const etapas = ETAPAS42[p.tipo];
  const X = (k: number) => 30 + k * (280 / Math.max(1, etapas.length - 1));
  return (
    <svg className="trilho42" viewBox="0 0 340 70" role="img" aria-label={`${NOME_DO_PROJETO42[p.tipo]} "${p.titulo}": ${p.etapas.length} de ${etapas.length} etapas feitas`}>
      <line x1="30" y1="26" x2="310" y2="26" stroke="var(--fio)" strokeWidth="4" strokeLinecap="round" />
      {p.etapas.length > 0 && <line x1="30" y1="26" x2={X(p.etapas.length - 1)} y2="26" stroke="var(--acao)" strokeWidth="4" strokeLinecap="round" />}
      {etapas.map((e, k) => {
        const feita = p.etapas[k];
        return (
          <g key={e.id}>
            <circle cx={X(k)} cy="26" r="10" fill={feita ? 'var(--acao)' : k === p.etapas.length ? 'var(--fundo)' : 'var(--bg-inset)'} stroke={k === p.etapas.length ? 'var(--acao)' : 'var(--fio)'} strokeWidth="2" />
            <text x={X(k)} y="30" textAnchor="middle" fontSize="9" fill={feita ? '#fff' : 'var(--tinta)'}>{k + 1}</text>
            <text x={X(k)} y="52" textAnchor="middle" fontSize="8" fill="var(--tinta)">{e.nome.slice(0, 16)}</text>
            {feita && <text x={X(k)} y="63" textAnchor="middle" fontSize="7" fill="var(--tinta-2)">{feita.escolha.replace(/_/g, ' ').slice(0, 16)}</text>}
          </g>
        );
      })}
    </svg>
  );
}

function Projeto({ vida, agir, x, ling }: { vida: Vida; agir: Agir; x: Art42; ling: Linguagem42 }) {
  const [titulo, setTitulo] = useState('');
  const p = x.projeto;
  if (!p) {
    return (
      <div className="proj42">
        <p className="nota42">Um projeto anda em etapas, duas por ano. Cada etapa tem escolhas da época (gravar em casa só existe depois de 2000; a playlist, depois de 2014), com custo e com efeito na crítica e no público. No fim, a obra sai.</p>
        <label className="proj42__titulo">Título (opcional) <input value={titulo} maxLength={60} onChange={e => setTitulo(e.target.value)} placeholder="o motor sugere um" /></label>
        <div className="esp42__linha">
          {projetosPossiveis42(vida, ling).map(t => <BotaoAcao key={t} vida={vida} agir={agir} aoAgir={() => setTitulo('')} acao={P42({ o: 'arte42', acao: 'comecar', tipo: t, ...(titulo.trim() && t !== 'papel' ? { titulo: titulo.trim() } : {}) })}>Começar {NOME_DO_PROJETO42[t]}</BotaoAcao>)}
        </div>
        {x.projetos.length > 0 && <Feitos x={x} />}
      </div>
    );
  }
  const k = etapaAtual42(p);
  const et = ETAPAS42[p.tipo][k];
  const ops = opcoesDaEtapa42(p.tipo, k, ano42(vida));
  const base = custoBase42(vida);
  const cheio = etapasNoAno42(p, anoTemporada42(vida)) >= etapasPorAno71(p);
  return (
    <div className="proj42">
      <h4>{cap42(NOME_DO_PROJETO42[p.tipo])} “{p.titulo}”</h4>
      <Trilho42 p={p} />
      {et && cheio && <p className="nota42"><b>Etapa {k + 1}: {et.nome}</b> — fica para o ano que vem. Duas etapas por ano: o resto do tempo é para viver (e o trabalho amadurece).</p>}
      {et && !cheio && (
        <section className="esp42__bloco">
          <h4>Etapa {k + 1}: {et.nome}</h4>
          <div className="jogos42__escolhas">
            {ops.map(o => {
              const custo = Math.round(base * o.custo / 100) * 100;
              return <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'arte42', acao: 'etapa', escolha: o.id })}>{o.rotulo}{custo > 0 ? ` · ${dinheiro(custo)}` : ''}<small className="mesa42__efeito">{o.sobre}</small></BotaoAcao>;
            })}
          </div>
          <p className="nota42">{p.tipo === 'papel' ? 'As três etapas cabem no tempo da produção.' : 'Até duas etapas por ano.'}</p>
        </section>
      )}
      <ul className="proj42__feitas">{p.etapas.map((e, i) => <li key={i}>{e.texto}</li>)}</ul>
      <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={P42({ o: 'arte42', acao: 'abandonar' })}>Engavetar o projeto</BotaoAcao>
      {x.projetos.length > 0 && <Feitos x={x} />}
    </div>
  );
}

function Feitos({ x }: { x: Art42 }) {
  return (
    <details className="proj42__historico">
      <summary>Os projetos de antes ({x.projetos.length})</summary>
      <ul>{x.projetos.slice().reverse().map(p => <li key={p.id}><b>{p.titulo}</b> · {NOME_DO_PROJETO42[p.tipo]}{p.abandonado ? ' · engavetado' : p.recepcao !== undefined ? ` · crítica ${['fria', 'morna', 'boa', 'consagradora'][p.recepcao]}, público ${['pequeno', 'fiel', 'grande', 'enorme'][p.comercial ?? 0]}` : p.tipo === 'papel' ? ' · espera o fim da produção' : ''}</li>)}</ul>
    </details>
  );
}

function GrupoArte({ vida, agir, x, ling }: { vida: Vida; agir: Agir; x: Art42; ling: Linguagem42 }) {
  const acoes = (Object.keys(ROTULO_GRUPO_ARTE42) as Exclude<AcaoGrupoArte42, 'aproximar'>[]).filter(a => !(a === 'creditos' && ling === 'escrita'));
  return (
    <div>
      <Grupo42 grupo={x.grupo} acao={p => <BotaoAcao vida={vida} agir={agir} ocultarBloqueado acao={P42({ o: 'arte42', acao: 'grupo', grupo: 'aproximar', alvo: p.id })}>Chegar junto</BotaoAcao>} />
      <div className="esp42__linha">{acoes.map(a => <BotaoAcao key={a} vida={vida} agir={agir} acao={P42({ o: 'arte42', acao: 'grupo', grupo: a })}>{ROTULO_GRUPO_ARTE42[a]}</BotaoAcao>)}</div>
    </div>
  );
}

/** VIDA 55 · sugestão 14: o que falta para viver disso, com os números, e o que se lança fora do álbum. */
function ViverDisso55({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x = viverDaArte55(vida);
  if (!x || x.vive) return null;
  const linha = (rotulo: string, tem: number, pede: number) => <li className={tem >= pede ? 'ok55' : ''}>{tem >= pede ? '✓' : '○'} {rotulo}: {tem} de {pede}</li>;
  return (
    <section className="esp42__bloco" data-viver55>
      <h4>Viver disso</h4>
      <ul className="viver55">{linha('Técnica', x.tecnica, x.pedeTecnica)}{linha('Público', x.publico, x.pedePublico)}</ul>
      <p className="nota42">Hoje, o palco renderia perto de {dinheiro(x.porMes)} por mês, num ano comum.</p>
      <div className="esp42__linha"><BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'arte55', acao: 'viver' })}>Viver disso<small className="mesa42__efeito">Deixa o trabalho de agora. A renda passa a variar com o ano.</small></BotaoAcao></div>
    </section>
  );
}

function Lancar55({ vida, agir }: { vida: Vida; agir: Agir }) {
  return (
    <section className="esp42__bloco" data-lancar55>
      <h4>Entre um álbum e outro</h4>
      <div className="jogos42__escolhas">
        {lancamentos55(vida).map(l => <BotaoAcao key={l.id} vida={vida} agir={agir} acao={P42({ o: 'arte55', acao: 'lancar', qual: l.id })}>{l.rotulo}{l.custo ? ` · ${dinheiro(l.custo)}` : ''}<small className="mesa42__efeito">{l.sobre} Uma vez por ano.</small></BotaoAcao>)}
      </div>
    </section>
  );
}

function Carreira({ vida, x, agir }: { vida: Vida; x: Art42; agir: Agir }) {
  return (
    <div>
      <ViverDisso55 vida={vida} agir={agir} />
      <Medidor42 valor={x.fas} faixas={FAIXAS_FAS} rotulo="Os seus fãs" legenda={`Os fãs: ${x.fas}/100${x.faClube ? ` · ${x.faClube}` : ' · o fã-clube nasce quando passarem de 75'}.${publicoDe42(vida) >= 1 ? ` Público: ${Math.round(publicoDe42(vida))}.` : ''}`} />
      {x.contrato
        ? <p className="nota42">Contrato com <b>{x.contrato.nome}</b> até {x.contrato.ate}: {Math.round(x.contrato.royalties * 100)}% do que a obra render; {x.contrato.controle >= 0.4 ? 'a casa opina muito no trabalho' : 'você manda no trabalho'}.</p>
        : <p className="nota42">Sem contrato: tudo seu — o risco também. As propostas chegam pela mesa.</p>}
      <Escada42 degraus={escadaDaArte42(vida, x)} regras={regrasDaArte42(vida, x)} />
      {x.rival && (
        <section className="esp42__bloco rival42">
          <h4>O rival de geração</h4>
          <p><b>{x.rival.nome}</b> · força {x.rival.forca}</p>
          {x.rival.ultimo && <p className="nota42">{x.rival.ultimo.ano}: {x.rival.ultimo.texto}</p>}
        </section>
      )}
    </div>
  );
}

/** VIDA 71: as partes que a obra do ofício não tinha (as datas do ano, a gente da editora ou da companhia, a mesa, os anos), para quem escreve ou dança ter um painel só. */
export type ParteDaArte71 = 'agenda' | 'projeto' | 'grupo' | 'mesa' | 'livro';
export function abasDaArte71(vida: Vida): { id: ParteDaArte71; rotulo: string; conta?: number }[] {
  const x = obraUnica71(vida) && artistaAtivo42(vida)?.oficio === 'principal' ? art42De(vida) : undefined;
  if (!x) return [];
  const mesa = (vida.c42?.mesa ?? []).filter(s => s.area === 'arte').length;
  return [
    { id: 'agenda', rotulo: `A agenda ${x.ano}`, conta: x.datas.filter(d => !d.feito).length || undefined },
    ...(x.projeto ? [{ id: 'projeto' as const, rotulo: `${cap42(NOME_DO_PROJETO42[x.projeto.tipo])} já começado` }] : []),
    ...(mesa ? [{ id: 'mesa' as const, rotulo: 'A mesa', conta: mesa }] : []),
    { id: 'grupo', rotulo: x.linguagem === 'danca' ? 'A companhia' : 'A editora' },
    ...(x.livro.length ? [{ id: 'livro' as const, rotulo: 'Os anos' }] : [])
  ];
}
export function ParteArte71({ vida, agir, parte }: { vida: Vida; agir: Agir; parte: ParteDaArte71 }) {
  const a = artistaAtivo42(vida), x = a ? art42De(vida) : undefined;
  if (!a || !x) return null;
  if (parte === 'agenda') return <Agenda vida={vida} agir={agir} x={x} ling={a.ling} />;
  if (parte === 'projeto') return <Projeto vida={vida} agir={agir} x={x} ling={a.ling} />;
  if (parte === 'grupo') return <GrupoArte vida={vida} agir={agir} x={x} ling={a.ling} />;
  if (parte === 'mesa') return <Mesa42 vida={vida} agir={agir} area="arte" />;
  return <><Livro42View livro={x.livro} vazio="O livro começa quando o primeiro ano fechar." />{x.projetos.length > 0 && <Feitos x={x} />}</>;
}

export function Arte42({ vida, agir }: { vida: Vida; agir: Agir }) {
  // VIDA 71: quem vive de atuar tem a agenda, o elenco e a mesa em Convites e Fora de cena; aqui fica a peça própria e a escada.
  const ator = /^ator/.test(vida.trabalho.atual?.ocupacaoId ?? '');
  const [parte, setParte] = useState<Parte>(ator ? 'projeto' : 'agenda');
  const a = artistaAtivo42(vida);
  const x = a ? art42De(vida) : undefined;
  if (!a || !x) return null;
  const abertos = (vida.c42?.mesa ?? []).filter(s => s.area === 'arte').length;
  const todos: { id: Parte; rotulo: string; conta?: number }[] = [
    { id: 'agenda', rotulo: `A agenda ${x.ano}`, conta: x.datas.filter(d => !d.feito).length },
    { id: 'projeto', rotulo: x.projeto ? `${cap42(NOME_DO_PROJETO42[x.projeto.tipo])}` : 'O projeto' },
    { id: 'grupo', rotulo: a.ling === 'musica' ? 'A banda' : a.ling === 'danca' ? 'A companhia' : a.ling === 'escrita' ? 'A editora' : 'O elenco' },
    { id: 'carreira', rotulo: 'A carreira' },
    { id: 'mesa', rotulo: 'A mesa', conta: abertos },
    { id: 'livro', rotulo: 'Os anos' }
  ];
  const itens = ator ? todos.filter(t => !['agenda', 'grupo', 'mesa'].includes(t.id)) : todos;
  return (
    <section className="art42" aria-labelledby="art42-titulo">
      <h3 id="art42-titulo" className="subtitulo">A arte a fundo · {nomeDaLinguagem42(a.ling)}</h3>
      <Subnav rotulo="Partes da carreira artística" prefixo="art42" itens={itens} atual={parte} aoMudar={setParte} />
      <div id="art42-painel" role="tabpanel" aria-labelledby={`art42-aba-${parte}`}>
        {parte === 'agenda' && <Agenda vida={vida} agir={agir} x={x} ling={a.ling} />}
        {parte === 'projeto' && <><Projeto vida={vida} agir={agir} x={x} ling={a.ling} />{a.ling === 'musica' && <Lancar55 vida={vida} agir={agir} />}</>}
        {parte === 'grupo' && <GrupoArte vida={vida} agir={agir} x={x} ling={a.ling} />}
        {parte === 'carreira' && <Carreira vida={vida} x={x} agir={agir} />}
        {parte === 'mesa' && <Mesa42 vida={vida} agir={agir} area="arte" />}
        {parte === 'livro' && <Livro42View livro={x.livro} vazio="O livro começa quando o primeiro ano fechar." />}
      </div>
    </section>
  );
}
export default Arte42;
