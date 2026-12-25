/** VIDA 70 · o álbum da família: a árvore, o que passou de mão, as fotos e as vidas de quem veio antes. */
import { useMemo, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { arvore70, datasDoNo70, fotos70, idadeDoNo70, idadesDoNo70, linhagemDe70, oQuePassou70, quandoFoiAFoto70, type NoDoAlbum70 } from '../../motor/v70/album70';
import { Retrato } from '../avatar/Retrato';
import { Linhagem } from '../jogo/Linhagem';
import { Partes67, type Parte67 } from '../v67/Partes67';
import './lar70.css';
import './familia70.css';

type Parte = 'arvore' | 'passou' | 'fotos' | 'antes';

function Rosto({ vida, n, t, idade }: { vida: Vida; n: NoDoAlbum70; t: number; idade?: number }) {
  // Sem retrato guardado, a inicial: nenhum rosto é inventado.
  if (!n.visual) return <svg width={t} height={t} viewBox="0 0 40 40" role="img" aria-label={n.curto}><circle cx="20" cy="20" r="19" fill="var(--tom-wash)" /><text x="20" y="26" textAnchor="middle" fontSize="17" fill="currentColor">{n.curto.charAt(0)}</text></svg>;
  return <Retrato especie={undefined} visual={n.visual} genero={n.genero} idade={idade ?? idadeDoNo70(vida, n)} semente={n.id === 'eu' ? vida.eu.semente ?? 'eu' : n.id} tamanho={t} rotulo={n.curto} falecido={idade === undefined && n.tMorte !== undefined} />;
}

function Arvore({ vida, abrirPessoa }: { vida: Vida; abrirPessoa?: (id: string) => void }) {
  const niveis = useMemo(() => arvore70(vida), [vida]);
  const [pedido, setPedido] = useState('eu');
  const todos = niveis.flatMap(n => n.gente), n = todos.find(x => x.id === pedido) ?? todos.find(x => x.id === 'eu')!;
  const linha = linhagemDe70(niveis, n.id), idades = idadesDoNo70(vida, n);
  return (
    <div className="album70">
      <div>
        {niveis.map(g => (
          <div className="ger70" key={g.nivel}>
            <h3>{g.titulo}</h3>
            <div>{g.gente.map(p => (
              <button type="button" key={p.id} className={`gal70${linha.has(p.id) ? ' gal70--linha' : ''}`} aria-pressed={p.id === n.id} onClick={() => setPedido(p.id)}>
                <Rosto vida={vida} n={p} t={60} /><b>{p.curto}</b><small>{datasDoNo70(p)}</small>
              </button>
            ))}</div>
          </div>
        ))}
      </div>
      <aside className="retratao70" aria-live="polite" aria-label={`Retrato de ${n.curto}`}>
        <Rosto vida={vida} n={n} t={120} />
        <h2>{n.nome}</h2>
        <small>{n.rotulo.charAt(0).toUpperCase() + n.rotulo.slice(1)} · {datasDoNo70(n)}</small>
        {n.linha && <p>{n.linha}</p>}
        {n.visual && idades.length > 1 && <>
          <h3>Ao longo do tempo</h3>
          <div className="tempo70">{idades.map(i => <span key={i}><Rosto vida={vida} n={n} t={52} idade={i} /><small>{i} {i === 1 ? 'ano' : 'anos'}</small></span>)}</div>
        </>}
        {n.abre && abrirPessoa && <button type="button" className="botao botao--secundario" onClick={() => abrirPessoa(n.id)}>Abrir a página de {n.curto}</button>}
      </aside>
    </div>
  );
}

function Fotos({ vida }: { vida: Vida }) {
  const fs = useMemo(() => fotos70(vida), [vida]);
  if (!fs.length) return <p className="nota">Casamentos, nascimentos, viagens e festas viram fotos aqui.</p>;
  return (
    <div className="fotos70">
      {fs.map(f => (
        <figure key={f.id}>
          <div className={`foto70 foto70--${f.cena}${anoDe(f.t) < 1970 ? ' foto70--antiga' : ''}`}>{f.rostos.map(r => <Retrato especie={undefined} key={r.id} visual={r.visual} genero={r.genero} idade={r.idade} semente={r.id === 'eu' ? vida.eu.semente ?? 'eu' : r.id} tamanho={f.rostos.length > 2 ? 72 : 96} rotulo={r.nome} />)}</div>
          <figcaption>{f.legenda}<small>{quandoFoiAFoto70(f)}</small></figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Album70({ vida, abrirPessoa }: { vida: Vida; abrirPessoa?: (id: string) => void }) {
  const passou = oQuePassou70(vida);
  const partes: Parte67<Parte>[] = [
    { id: 'arvore', rotulo: 'A árvore', ver: () => <Arvore vida={vida} abrirPessoa={abrirPessoa} /> },
    { id: 'passou', rotulo: 'O que passou de mão', ver: () => (passou.length ? <ul className="linhas70">{passou.map(x => <li key={x.id} className="linha70"><span className="linha70__t"><b>{x.titulo}</b><small>{x.texto}</small></span></li>)}</ul> : <p className="nota">Relíquias, tradições e cartas da família aparecem aqui.</p>) },
    { id: 'fotos', rotulo: 'As fotos', ver: () => <Fotos vida={vida} /> },
    ...(vida.linhagem?.geracoes.length ? [{ id: 'antes' as const, rotulo: 'As vidas de antes', ver: () => <Linhagem vida={vida} /> }] : [])
  ];
  return <Partes67 chave="album70" rotulo="Partes do álbum" partes={partes} padrao="arvore" />;
}
