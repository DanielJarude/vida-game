/** VIDA 69 · o diário e as cartas, no Hoje: a carta que chegou, a página do ano, a carta para depois e o que ficou de quem veio antes. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { cartasChegadas69, cartasFechadas69, fotoDeHoje69, idadesDaCarta69, LIMITE_CARTA69, LIMITE_PAGINA69, type Carta69, type Foto69 } from '../../motor/v69/cartas69';
import { BotaoAcao, Secao } from '../comum';
import { sobDemanda } from '../util/sobDemanda';
import { Partes67 } from '../v67/Partes67';
import './v69.css';

const Livro70 = sobDemanda(() => import('../v70/Livro70').then(m => m.Livro70));

const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'carta69', ...x } } as Acao);
const animo = (n: number) => (n >= 70 ? 'Bem' : n >= 45 ? 'Mais ou menos' : 'Mal');
const Texto = ({ t }: { t: string }) => <p className="carta69__texto">{t}</p>;

function Lado({ titulo, f }: { titulo: string; f: Foto69 }) {
  const l: [string, string | undefined][] = [['Onde', f.lugar], ['Mais perto', f.perto], ['Amor', f.amor], ['Trabalho', f.trabalho], ['Como estava', animo(f.felicidade)]];
  return <div><h4>{titulo}</h4><dl className="produto69__fatos">{l.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b ?? (a === 'Trabalho' ? 'Nenhum' : 'Ninguém')}</dd></div>)}</dl></div>;
}

function CartaAberta({ vida, agir, c }: { vida: Vida; agir: (a: Acao) => boolean; c: Carta69 }) {
  return (
    <section className="carta69 carta69--aberta" aria-label={`A carta dos seus ${c.foto.idade} anos`}>
      <h3>A carta dos seus {c.foto.idade} anos</h3>
      <Texto t={c.texto} />
      <div className="carta69__lados"><Lado titulo={`Em ${anoDe(c.t)}`} f={c.foto} /><Lado titulo="Hoje" f={fotoDeHoje69(vida)} /></div>
      <div className="grupo-acoes grupo-acoes--linha">
        <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'fim', id: c.id, como: 'guardar' })} variante="principal">Guardar a carta</BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'fim', id: c.id, como: 'rasgar' })} variante="secundario">Rasgar a carta</BotaoAcao>
      </div>
      <p className="nota">Guardar traz felicidade. Rasgar alivia o estresse, e o texto se perde.</p>
    </section>
  );
}

/** VIDA 70: a partir dos 60 (ou com um livro herdado), o Diário ganha a parte da autobiografia. */
export function Diario69(p: { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void }) {
  const livro = idade(p.vida) >= 60 || !!p.vida.livro70?.familia?.length;
  if (!livro) return <Paginas69 {...p} />;
  return <Partes67 chave="diario69" rotulo="Diário" nivel={2} padrao="paginas" partes={[
    { id: 'paginas', rotulo: 'Páginas e cartas', ver: () => <Paginas69 {...p} /> },
    { id: 'livro', rotulo: idade(p.vida) >= 60 ? 'A sua história' : 'Livros da família', ver: () => <Livro70 {...p} /> }]} />;
}

function Paginas69({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [pagina, setPagina] = useState(''), [carta, setCarta] = useState('');
  const idades = idadesDaCarta69(vida);
  const [aos, setAos] = useState(0);
  const escolhida = idades.includes(aos) ? aos : idades.includes(40) ? 40 : idades[0];
  const e = vida.cartas69, i = idade(vida), fechadas = cartasFechadas69(vida), lidas = (e?.cartas ?? []).filter(c => c.lida === 'guardar');
  const jaEscreveu = (e?.diario ?? []).some(p => p.t === vida.t);
  if (i < 10) return <p className="vazio">O diário abre quando você fizer 10 anos.</p>;
  return (
    <div className="diario69">
      {cartasChegadas69(vida).map(c => <CartaAberta key={c.id} vida={vida} agir={agir} c={c} />)}
      <Secao titulo="Este ano">
        {jaEscreveu ? <p className="nota">A página deste ano já está escrita.</p> : <div className="carta69__campo">
          <label className="campo"><span className="campo__rotulo">O que você quer lembrar de {anoDe(vida.t)}</span><textarea rows={4} maxLength={LIMITE_PAGINA69} value={pagina} onChange={x => setPagina(x.target.value)} /></label>
          <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'diario', texto: pagina })} variante="principal" aoAgir={() => setPagina('')}>Escrever no diário</BotaoAcao>
        </div>}
      </Secao>
      <Secao titulo="Carta para depois">
        {idades.length > 0 && fechadas.length < 3 && <div className="carta69__campo">
          <label className="campo"><span className="campo__rotulo">Abrir aos</span><select value={escolhida} onChange={x => setAos(Number(x.target.value))}>{idades.map(n => <option key={n} value={n}>{n} anos</option>)}</select></label>
          <label className="campo"><span className="campo__rotulo">Para você, aos {escolhida}</span><textarea rows={6} maxLength={LIMITE_CARTA69} value={carta} onChange={x => setCarta(x.target.value)} /></label>
          <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'escrever', texto: carta, aos: escolhida })} variante="principal" aoAgir={() => setCarta('')}>Fechar a carta</BotaoAcao>
          <p className="nota">Depois de fechada, só abre na idade escolhida. Junto dela fica guardado como a sua vida está hoje.</p>
        </div>}
        {fechadas.length > 0 && <ul className="carta69__fechadas">{fechadas.map(c => <li key={c.id}>Escrita aos {c.foto.idade}. Abre aos {c.aos}.</li>)}</ul>}
        {!idades.length && !fechadas.length && <p className="nota">Não há mais carta para mandar adiante. O diário continua.</p>}
      </Secao>
      {(e?.diario.length ?? 0) > 0 && <Secao titulo="As páginas">{[...e!.diario].reverse().map(p => <article key={p.t} className="carta69"><h4>{anoDe(p.t)}, aos {p.idade}</h4><Texto t={p.texto} /></article>)}</Secao>}
      {lidas.length > 0 && <Secao titulo="Cartas guardadas" recolhivel aberta={false}>{lidas.map(c => <article key={c.id} className="carta69"><h4>Escrita aos {c.foto.idade}, aberta aos {c.aos}</h4><Texto t={c.texto} /></article>)}</Secao>}
      {(e?.legado ?? []).map((l, k) => <Secao key={k} titulo={`O que ${l.de} deixou escrito`} recolhivel aberta={k === 0}>
        {l.cartas.map(c => <article key={c.id} className="carta69"><h4>Uma carta que {l.de} nunca abriu, escrita aos {c.foto.idade}</h4><Texto t={c.texto} /></article>)}
        {[...l.paginas].reverse().map(p => <article key={p.t} className="carta69"><h4>{anoDe(p.t)}, aos {p.idade}</h4><Texto t={p.texto} /></article>)}
      </Secao>)}
    </div>
  );
}
