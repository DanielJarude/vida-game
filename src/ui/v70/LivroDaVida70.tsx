/** VIDA 70 · O LIVRO DA VIDA: a capa, os capítulos, as conquistas. O mesmo livro na tela final e na estante. */
import { useRef, useState, type ReactNode } from 'react';
import type { LivroDaVida70 as Livro, Rosto70 } from '../../motor/sistemas/livroDaVida70';
import { Retrato } from '../avatar/Retrato';
import { compartilharArquivo70, imagemDoLivro70 } from './livroImagem70';
import './livro70.css';

const Rosto = ({ r, t }: { r: Rosto70; t: number }) => <Retrato especie={undefined} visual={r.visual} genero={r.genero} idade={r.idade} semente={r.semente} tamanho={t} rotulo={`${r.nome}, ${r.idade} ${r.idade === 1 ? 'ano' : 'anos'}`} />;

export function LivroDaVida70({ livro, children }: { livro: Livro; /** O que mais dá para fazer com o livro (o link). */ children?: ReactNode }) {
  const [p, setP] = useState(0);
  const [estado, setEstado] = useState('');
  const capa = useRef<HTMLDivElement>(null);
  const n = livro.capitulos.length + 2;
  const mandar = async (soBaixar: boolean) => {
    setEstado('Fazendo a imagem…');
    try { setEstado({ compartilhado: 'Enviado.', baixado: 'A imagem foi salva nos downloads.', cancelado: '' }[await compartilharArquivo70(await imagemDoLivro70(livro, capa.current?.querySelector('svg')), livro.nome, soBaixar)]); }
    catch { setEstado('Não deu para fazer a imagem neste navegador.'); }
  };
  const c = livro.capitulos[p - 1];
  return (
    <section className="livro70" aria-labelledby="livro70-titulo">
      <h2 id="livro70-titulo" className="sr-only">O livro de {livro.nome}</h2>
      <div className="livro70__capa-oculta" ref={capa} aria-hidden><Rosto r={livro.rosto} t={240} /></div>
      <div className="livro70__folha" aria-live="polite" data-pagina70={p}>
        {p === 0 ? (
          <div className="livro70__capa">
            <Rosto r={livro.rosto} t={150} />
            <h3>{livro.nome}</h3><p>{livro.anos}</p><p className="livro70__linha">{livro.linha}</p>
            <small>{livro.capitulos.length} {livro.capitulos.length === 1 ? 'capítulo' : 'capítulos'}, {livro.conquistas.length} {livro.conquistas.length === 1 ? 'conquista' : 'conquistas'}</small>
          </div>
        ) : c ? (
          <div className="livro70__pagina">
            <figure className="livro70__foto"><div><Rosto r={c.rosto} t={c.com ? 112 : 160} />{c.com && <Rosto r={c.com} t={112} />}</div><figcaption>{c.legenda}</figcaption></figure>
            <div><small>{c.periodo}</small><h3>{c.titulo}</h3>{c.textos.map((t, k) => <p key={k}>{t}</p>)}</div>
          </div>
        ) : (
          <div className="livro70__fim">
            <h3>{livro.fim}</h3>
            {livro.conquistas.length ? <ul>{livro.conquistas.map((x, k) => <li key={k}><b>{x.texto}</b><small>{x.de} · {x.ano}</small></li>)}</ul> : <p>Nenhum prêmio, nenhum título. O que ficou está nos capítulos.</p>}
            {livro.causa && <p className="livro70__causa">{livro.causa}</p>}
          </div>
        )}
      </div>
      <div className="livro70__virar">
        <button type="button" className="botao botao--discreto" disabled={p === 0} onClick={() => setP(p - 1)}>Página anterior</button>
        <span className="nota">{p + 1} de {n}</span>
        <button type="button" className="botao botao--secundario" disabled={p === n - 1} onClick={() => setP(p + 1)}>Virar a página</button>
      </div>
      <div className="livro70__mandar">
        {typeof navigator !== 'undefined' && 'share' in navigator && <button type="button" className="botao botao--principal" onClick={() => void mandar(false)}>Mandar o livro</button>}
        <button type="button" className="botao botao--secundario" onClick={() => void mandar(true)}>Guardar como imagem</button>
        <span className="nota" role="status">{estado}</span>
      </div>
      {children}
    </section>
  );
}
