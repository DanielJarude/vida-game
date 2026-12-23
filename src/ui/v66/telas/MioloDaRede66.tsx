/**
 * VIDA 66 · CADA REDE COM O SEU MIOLO. Os apps já tinham a cor e a barra de cada rede, mas por dentro todos eram a mesma
 * lista de cartões. Agora a forma é a da rede: o Instagram é uma grade que abre a foto; o TikTok, um vídeo por vez; o
 * YouTube, a lista com a miniatura e os números; o X, o fio de texto. As publicações, os números, as reações e as ações
 * são os mesmos (os cartões de `Feed19` e de `MeusPosts30`): muda só como se percorre. Facebook, Twitch e OnlyFans seguem em
 * cartões, que é o jeito delas.
 */
import { useState, type ReactNode } from 'react';
import type { PlataformaId, Publicacao, Vida } from '../../../motor/tipos';
import type { Acao } from '../../../motor/acoes';
import { anoDe, MESES, mesDe } from '../../../motor/tempo';
import { seguidoresEmPalavras } from '../../../motor/sistemas/redesBase';
import { comentariosProprios30, curtidasProprias30 } from '../../../motor/v30/redes/redes30';
import type { Post19 } from '../../../motor/v19/conectada/feed19';
import { TemaDesenho } from '../../jogo/Redes';
import { Midia19 } from '../../v19/conectada/Feed19';
import MeusPosts30, { Previa30 } from '../../v30/redes/MeusPosts30';
import './miolos66.css';

const quando = (t: number) => `${MESES[mesDe(t)].slice(0, 3)} de ${anoDe(t)}`;
const FORMATO: Record<Post19['formato'], string> = { texto: 'Texto', foto: 'Foto', album: 'Álbum', video: 'Vídeo', story: 'Story' };

const comentarios = (n: number) => (n ? `${n} ${n === 1 ? 'comentário' : 'comentários'}` : 'sem comentários');

interface Peca { id: string; rotulo: string; selo?: string; capa: ReactNode; inteira: ReactNode }

/** A grade: três por linha; o toque abre a publicação inteira, com tudo o que se pode fazer nela. */
function Grade({ pecas, rotulo }: { pecas: Peca[]; rotulo: string }) {
  const [aberta, setAberta] = useState<string | null>(null);
  const p = aberta ? pecas.find(x => x.id === aberta) : undefined;
  if (p) return <div className="grade66__aberta"><button type="button" className="botao botao--discreto miolo66__voltar" onClick={() => setAberta(null)}>‹ Voltar à grade</button>{p.inteira}</div>;
  return (
    <ul className="grade66" aria-label={rotulo}>
      {pecas.map(x => (
        <li key={x.id}><button type="button" className="grade66__peca" aria-label={x.rotulo} onClick={() => setAberta(x.id)}>{x.capa}{x.selo && <span className="grade66__selo">{x.selo}</span>}</button></li>
      ))}
    </ul>
  );
}

/** Um por vez: o anterior e o próximo, com a posição dita. */
function UmPorVez({ pecas, rotulo }: { pecas: Peca[]; rotulo: string }) {
  const [k, setK] = useState(0);
  const n = Math.min(k, pecas.length - 1);
  return (
    <div className="umavez66" role="group" aria-label={rotulo}>
      <div key={pecas[n].id}>{pecas[n].inteira}</div>
      <div className="umavez66__nav">
        <button type="button" className="botao botao--secundario" disabled={n === 0} onClick={() => setK(n - 1)}>Anterior</button>
        <span aria-live="polite">{n + 1} de {pecas.length}</span>
        <button type="button" className="botao botao--secundario" disabled={n === pecas.length - 1} onClick={() => setK(n + 1)}>Próximo</button>
      </div>
    </div>
  );
}

/** O miolo do que os outros publicaram. `cartao`: o cartão de sempre, com as ações. */
export function MioloDaRede66({ vida, id, posts, cartao }: { vida: Vida; id: PlataformaId; posts: Post19[]; cartao: (x: Post19) => ReactNode }) {
  const um = (x: Post19) => <ol className="feed19__lista">{cartao(x)}</ol>;
  const nome = (x: Post19) => vida.pessoas[x.pid]?.nome ?? '';
  if (id === 'instagram') return (
    <Grade rotulo="Publicações" pecas={posts.map(x => ({
      id: x.chave, rotulo: `${FORMATO[x.formato]} de ${nome(x)}, ${quando(x.t)}: ${x.titulo || x.legenda}`, selo: x.formato === 'foto' || x.formato === 'texto' ? undefined : FORMATO[x.formato],
      capa: <><span className="grade66__arte" aria-hidden>{x.formato === 'texto' ? <span className="grade66__texto">{x.legenda}</span> : <Midia19 vida={vida} post={{ ...x, formato: 'foto' }} />}</span><span className="grade66__nome" aria-hidden>{nome(x)}</span></>,
      inteira: um(x)
    }))} />
  );
  if (id === 'tiktok') return <UmPorVez rotulo="Vídeos" pecas={posts.map(x => ({ id: x.chave, rotulo: nome(x), capa: null, inteira: um(x) }))} />;
  return <ol className={`feed19__lista${id === 'x' ? ' fio66' : ''}`}>{posts.map(cartao)}</ol>;
}

/** O miolo do que você publicou (o perfil, e o início do YouTube). */
export function MeuMiolo66({ vida, agir, id, arroba, lista }: { vida: Vida; agir: (a: Acao) => boolean; id: PlataformaId; arroba: string; lista: Publicacao[] }) {
  const inteira = (x: Publicacao, n: number) => <MeusPosts30 vida={vida} agir={agir} id={id} arroba={arroba} lista={[x]} n0={n} />;
  const estado = (x: Publicacao) => (x.polemica ? 'Polêmica' : x.viral ? 'Viral' : undefined);
  if (id === 'instagram') return <Grade rotulo="O que você publicou" pecas={lista.map((x, n) => ({ id: x.id, rotulo: `${x.texto}, ${quando(x.t)}`, selo: estado(x), capa: <><span className="grade66__arte grade66__arte--minha" aria-hidden><TemaDesenho tema={x.tema} tamanho={34} /></span><span className="grade66__nome" aria-hidden>♥ {seguidoresEmPalavras(curtidasProprias30(x))}</span></>, inteira: inteira(x, n) }))} />;
  if (id === 'tiktok') return <UmPorVez rotulo="Os seus vídeos" pecas={lista.map((x, n) => ({ id: x.id, rotulo: x.texto, capa: null, inteira: inteira(x, n) }))} />;
  if (id === 'youtube') return <ListaDeVideos vida={vida} lista={lista} inteira={inteira} />;
  if (id === 'x') return <div className="fio66"><MeusPosts30 vida={vida} agir={agir} id={id} arroba={arroba} lista={lista} /></div>;
  return <MeusPosts30 vida={vida} agir={agir} id={id} arroba={arroba} lista={lista} />;
}

function ListaDeVideos({ vida, lista, inteira }: { vida: Vida; lista: Publicacao[]; inteira: (x: Publicacao, n: number) => ReactNode }) {
  const [aberto, setAberto] = useState<string | null>(null);
  const k = lista.findIndex(x => x.id === aberto);
  if (k >= 0) return <div className="grade66__aberta"><button type="button" className="botao botao--discreto miolo66__voltar" onClick={() => setAberto(null)}>‹ Voltar à lista</button>{inteira(lista[k], k)}</div>;
  const maior = Math.max(...lista.map(x => x.alcance));
  return (
    <ol className="videos66" aria-label="Os seus vídeos">
      {lista.map((x, n) => (
        <li key={x.id}><button type="button" className="videos66__item" onClick={() => setAberto(x.id)}>
          <span className="videos66__capa" aria-hidden><Previa30 vida={vida} pl="youtube" pub={x} n={n} /></span>
          <span className="videos66__texto">
            <strong>{x.texto}</strong>
            <span>{seguidoresEmPalavras(x.alcance)} visualizações · {quando(x.t)}</span>
            <span>{seguidoresEmPalavras(curtidasProprias30(x))} curtidas · {comentarios(comentariosProprios30(vida, x).length)}{x.novos > 0 ? ` · +${seguidoresEmPalavras(x.novos)} ${x.novos === 1 ? 'inscrito' : 'inscritos'}` : ''}</span>
            {(x.viral || x.polemica || (lista.length > 2 && x.alcance === maior)) && <span className="videos66__selo">{x.polemica ? 'Polêmica' : x.viral ? 'Viralizou' : 'O mais visto'}</span>}
          </span>
        </button></li>
      ))}
    </ol>
  );
}
