/** VIDA 76 · AS CONQUISTAS, no menu inicial: o que já aconteceu nas suas vidas, o que falta e a peça que cada uma libera. */
import { bonusDaConquista77, ONDE77 } from '../../motor/dados77/premios77';
import { useState } from 'react';
import type { ControleVida } from '../useVida';
import { CONQUISTAS76, GRUPOS76, LOJA_DO_PREMIO76, type Conquista76, type Feita76, type Grupo76 } from '../../motor/dados76/conquistas76';
import { ArtePremio76 } from './ArtePremio76';
import './conquistas76.css';

const doGrupo = (g: Grupo76) => CONQUISTAS76.filter(x => x.grupo === g);
const deQuem = (f: Feita76) => (f.quem ? `Com ${f.quem}${f.idade === undefined ? '' : f.idade === 0 ? ', ao nascer' : `, aos ${f.idade} ${f.idade === 1 ? 'ano' : 'anos'}`}` : 'Numa vida passada');

function Uma({ x, f }: { x: Conquista76; f?: Feita76 }) {
  const oculta = x.grupo === 'escondidas' && !f;
  return (
    <li className={`conquista76${f ? ' conquista76--feita' : ''}`} data-conquista76={x.id} data-feita76={f ? 1 : 0}>
      <span className="conquista76__arte">{oculta ? <i aria-hidden="true">?</i> : <ArtePremio76 p={x.premio} />}</span>
      <span className="conquista76__texto">
        <b>{oculta ? 'Conquista escondida' : x.nome}</b>
        <span>{oculta ? 'Aparece aqui quando acontecer.' : f ? `${x.como}. ${deQuem(f)}.` : `${x.como}.`}</span>
        {!oculta && <small>{f ? <><strong>{x.premio.nome}</strong>: à venda {LOJA_DO_PREMIO76[x.premio.tipo]}</> : <>Libera: {x.premio.nome}</>}</small>}
        {!oculta && bonusDaConquista77(x.id) && <small>{f ? <><strong>{bonusDaConquista77(x.id)!.nome}</strong>: {ONDE77[bonusDaConquista77(x.id)!.tipo]}</> : <>E também: {bonusDaConquista77(x.id)!.nome}</>}</small>}
      </span>
      {f && <span className="conquista76__selo">Feita</span>}
    </li>
  );
}

export function Conquistas76({ c }: { c: ControleVida }) {
  const feitas = c.estatisticas?.conquistas76 ?? {};
  const total = CONQUISTAS76.filter(x => feitas[x.id]).length;
  const [grupo, setGrupo] = useState<Grupo76>('vidas');
  const lista = doGrupo(grupo), nome = GRUPOS76.find(g => g.id === grupo)!.nome;
  return (
    <main className="conquistas76">
      <button type="button" className="botao botao--discreto" onClick={() => c.setTela(c.vida ? 'jogo' : 'inicio')}>← {c.vida ? 'Voltar ao jogo' : 'Início'}</button>
      <h1>Conquistas</h1>
      <p className="conquistas76__conta"><b>{total} de {CONQUISTAS76.length}</b> <progress max={CONQUISTAS76.length} value={total} aria-label="Conquistas feitas" /></p>
      <p className="nota">Valem para todas as suas vidas neste aparelho. Cada uma põe uma peça nova à venda; em cada vida, ela ainda precisa ser comprada.</p>
      <div className="conquistas76__grupos" role="group" aria-label="Grupos de conquistas">
        {GRUPOS76.map(g => { const xs = doGrupo(g.id); return <button key={g.id} type="button" aria-pressed={g.id === grupo} onClick={() => setGrupo(g.id)}><b>{g.nome}</b><span>{xs.filter(x => feitas[x.id]).length} de {xs.length}</span></button>; })}
      </div>
      <h2>{nome}</h2>
      <ul className="conquistas76__lista" aria-label={nome}>{lista.map(x => <Uma key={x.id} x={x} f={feitas[x.id]} />)}</ul>
    </main>
  );
}
