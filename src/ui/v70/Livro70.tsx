/** VIDA 70 · a tela: a autobiografia (os capítulos, a capa, quem leu) e os livros da família. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idadePessoa } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import {
  capitulos70, chanceDaEditora70, chanceEmPalavras70, custoDaFamilia70, dentro70, IDADE_LIVRO70, idadeNoLivro70, LIMITE_TITULO70, LIVROS_NA_VIDA70, MINIMO_CAPS70, modo70, tituloAgora70, titulos70, type LivroPronto70, type Modo70
} from '../../motor/v70/livro70';
import { idade } from '../../motor/nucleo';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao, Secao } from '../comum';
import { Partes67 } from '../v67/Partes67';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import './fases70.css';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void };
const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'livro70', ...x } } as Acao);
const MODOS: [Modo70, string][] = [['contar', 'Contar'], ['nomes', 'Mudar os nomes'], ['fora', 'Deixar fora']];

const Capa = ({ titulo, autor }: { titulo: string; autor: string }) => <div className="capa70" role="img" aria-label={`A capa: ${titulo}, de ${autor}`}><b>{titulo}</b><span>{autor}</span></div>;

function Capitulos({ vida, agir }: P) {
  const n = dentro70(vida).length;
  return (
    <>
      <p className="quanto70"><b>{n}</b> {n === 1 ? 'capítulo' : 'capítulos'} no livro{n < MINIMO_CAPS70 && <span>O mínimo é {MINIMO_CAPS70}</span>}</p>
      <ol className="caps70">
        {capitulos70(vida).map(c => {
          const m = modo70(vida, c);
          return (
            <li key={c.chave} className={m === 'fora' ? 'caps70__fora' : undefined}>
              <h4>{c.titulo}{c.segredo && <span className="selo70">Segredo</span>}</h4>
              <p>{c.texto}</p><small>Aos {idadeNoLivro70(vida, c.t)}</small>
              <div className="caps70__modos" role="group" aria-label={`O capítulo ${c.titulo}`}>
                {MODOS.filter(([id]) => id !== 'nomes' || c.pessoas.length > 0).map(([id, r]) => <button key={id} type="button" aria-pressed={m === id} onClick={() => { if (m !== id) agir(op({ acao: 'capitulo', chave: c.chave, modo: id })); }}>{r}</button>)}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="nota">Segredo contado é segredo descoberto. Com os nomes mudados, às vezes ninguém percebe.</p>
    </>
  );
}

function Titulo({ vida, agir }: P) {
  const atual = tituloAgora70(vida), [texto, setTexto] = useState(atual);
  const usar = (t: string) => { setTexto(t); agir(op({ acao: 'titulo', titulo: t })); };
  return (
    <div className="edicao70">
      <Capa titulo={atual} autor={`${vida.eu.nome} ${vida.eu.sobrenome}`} />
      <div>
        <label className="campo"><span className="campo__rotulo">O título</span><input type="text" maxLength={LIMITE_TITULO70} value={texto} onChange={x => setTexto(x.target.value)} /></label>
        {texto.trim() !== atual && <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'titulo', titulo: texto })} variante="secundario">Usar este título</BotaoAcao>}
        <div className="ideias70" role="group" aria-label="Ideias de título">{titulos70(vida).filter(t => t !== atual).map(t => <button key={t} type="button" onClick={() => usar(t)}>{t}</button>)}</div>
        <ListaDeAcoes68 vida={vida} agir={agir} itens={[
          { id: 'familia', rotulo: 'Dez cópias, só para a família', sobre: dinheiro(custoDaFamilia70(vida)), acao: op({ acao: 'familia' }) },
          { id: 'editora', rotulo: 'Mandar a uma editora', sobre: `${chanceEmPalavras70(chanceDaEditora70(vida))}; a resposta vem no ano que vem`, acao: op({ acao: 'editora' }) }]} />
      </div>
    </div>
  );
}

function QuemLeu({ vida, l, abrirPessoa }: { vida: Vida; l: LivroPronto70; abrirPessoa?: (id: string) => void }) {
  return (
    <Secao titulo={l.titulo} extra={<small className="nota">{l.situacao === 'publicado' ? `Publicado em ${anoDe(l.t)}` : l.situacao === 'familia' ? `Dez cópias, ${anoDe(l.t)}` : l.situacao === 'enviado' ? 'Na editora' : 'Recusado'}</small>}>
      {l.resposta && <p className="dito70">{l.resposta}</p>}
      {l.situacao === 'enviado' && <p className="nota">A resposta chega no ano que vem.</p>}
      {l.reacoes.length > 0 && <ul className="leitores70">{l.reacoes.map(x => {
        const p = vida.pessoas[x.id];
        return <li key={x.id} className={`leitores70--${x.tom}`}>{p && <Retrato especie={p.especie} visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} tamanho={44} falecido={!p.vivo} />}<div>{abrirPessoa && p?.vivo ? <button type="button" onClick={() => abrirPessoa(x.id)}>{x.nome}</button> : <b>{x.nome}</b>}<p>{x.texto}</p></div></li>;
      })}</ul>}
      {l.leu && <p className="nota">{l.leu.nome} achou o livro na estante em {anoDe(l.leu.t)}.</p>}
    </Secao>
  );
}

function DaFamilia({ vida, agir }: P) {
  const f = vida.livro70?.familia ?? [];
  if (!f.length) return null;
  return (
    <Secao titulo="Os livros da família">
      {f.map((l, n) => (
        <details key={`${l.de}-${l.ano}-${n}`} className="mais70"><summary>{l.titulo}, de {l.de} ({l.ano})</summary>
          <ol className="caps70">{l.caps.map((c, k) => <li key={k}><h4>{c.titulo}</h4>{l.li !== undefined && <p>{c.texto}</p>}</li>)}</ol>
          {l.li === undefined ? <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'ler', n })} variante="secundario">Ler o livro</BotaoAcao> : l.leu && <p className="nota">{l.leu.nome} também leu.</p>}
        </details>
      ))}
    </Secao>
  );
}

export function Livro70(p: P) {
  const { vida } = p, livros = vida.livro70?.livros ?? [];
  const escreve = idade(vida) >= IDADE_LIVRO70 && !livros.some(l => l.situacao === 'enviado') && livros.filter(l => l.situacao !== 'recusado').length < LIVROS_NA_VIDA70;
  const partes = [
    ...(escreve ? [{ id: 'capitulos', rotulo: 'Capítulos', ver: () => <Capitulos {...p} /> }, { id: 'titulo', rotulo: 'Título', ver: () => <Titulo {...p} /> }] : []),
    ...(livros.length ? [{ id: 'leu', rotulo: 'Quem leu', ver: () => <>{[...livros].reverse().map(l => <QuemLeu key={l.id} vida={vida} l={l} abrirPessoa={p.abrirPessoa} />)}</> }] : [])
  ];
  return (
    <div className="fases70">
      {partes.length > 0 && <Partes67 chave="livro70" rotulo="A sua história" partes={partes} padrao={livros.length ? 'leu' : 'capitulos'} nivel={3} />}
      <DaFamilia {...p} />
    </div>
  );
}
