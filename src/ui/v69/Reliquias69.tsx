/** VIDA 69 · os objetos de família, no Patrimônio: de quem foi, o que viu, usar, entregar a um filho ou vender. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { candidatos69, herdeirosDaReliquia69, reliquias69De, reliquiasEntregues69, valorDaReliquia69, type Reliquia69, type TipoReliquia69 } from '../../motor/v69/reliquias69';
import { BotaoAcao, Secao } from '../comum';
import { dinheiroCurto } from '../leituraMaterial';
import './v69.css';

const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'reliquia69', ...x } } as Acao);
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

const T = { fill: 'none', stroke: '#4a4038', strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const DESENHOS: Record<TipoReliquia69, React.ReactNode> = {
  relogio: <><path d="M38 6h24l3 24H35zM38 94h24l3-24H35z" fill="#7a5236" stroke="#4a4038" strokeWidth="3" /><circle cx="50" cy="50" r="25" fill="#d9b45b" stroke="#4a4038" strokeWidth="3" /><circle cx="50" cy="50" r="18" fill="#fbf6e9" /><path d="M50 38v12l8 6M50 34v2M50 64v2M34 50h2M64 50h2" {...T} /></>,
  anel: <><circle cx="50" cy="62" r="26" fill="none" stroke="#4a4038" strokeWidth="11" /><circle cx="50" cy="62" r="26" fill="none" stroke="#d9b45b" strokeWidth="6" /><path d="M36 22h28l8 10-22 18-22-18z" fill="#4f86c6" stroke="#4a4038" strokeWidth="3" strokeLinejoin="round" /><path d="M28 32h44M42 32l8 18 8-18" {...T} strokeWidth={2} /></>,
  broche: <><ellipse cx="50" cy="50" rx="34" ry="27" fill="#c9ced6" stroke="#4a4038" strokeWidth="3" /><ellipse cx="50" cy="50" rx="24" ry="18" fill="#7d5a74" stroke="#4a4038" strokeWidth="2" /><path d="M50 40c6 0 10 5 6 10 4 4-2 10-6 8-4 2-10-4-6-8-4-5 0-10 6-10z" fill="#f1e7ee" /></>,
  caneta: <><path d="M22 84l6-20 42-46 12 12-44 46z" fill="#26425f" stroke="#4a4038" strokeWidth="3" strokeLinejoin="round" /><path d="M22 84l6-20 12 12z" fill="#d9b45b" stroke="#4a4038" strokeWidth="3" strokeLinejoin="round" /><path d="M58 31l12 12" stroke="#d9b45b" strokeWidth="5" /></>,
  medalha: <><path d="M36 6l14 34L64 6" {...T} strokeWidth={4} /><circle cx="50" cy="62" r="25" fill="#c9ced6" stroke="#4a4038" strokeWidth="3" /><path d="M50 46l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#f4f5f7" stroke="#4a4038" strokeWidth="2" strokeLinejoin="round" /></>,
  camera: <><path d="M12 32h20l6-10h24l6 10h20v48H12z" fill="#3d3a38" stroke="#231f1c" strokeWidth="3" strokeLinejoin="round" /><path d="M12 44h76v20H12z" fill="#7a5236" /><circle cx="50" cy="55" r="18" fill="#c9ced6" stroke="#231f1c" strokeWidth="3" /><circle cx="50" cy="55" r="10" fill="#27415c" /><circle cx="46" cy="51" r="3" fill="#ffffff" /></>
};
const Desenho = ({ x }: { x: Reliquia69 }) => <svg className="rel69__desenho" viewBox="0 0 100 100" role="img" aria-label={x.nome}>{DESENHOS[x.tipo]}</svg>;

const Donos = ({ x }: { x: Reliquia69 }) => <ol className="rel69__donos">{x.donos.map((d, k) => <li key={k}><strong>{d.nome}</strong> <span>{d.ate === undefined ? `desde ${d.de}` : d.ate === d.de ? d.de : `${d.de} a ${d.ate}`}</span></li>)}</ol>;

function Uma({ vida, agir, x }: { vida: Vida; agir: (a: Acao) => boolean; x: Reliquia69 }) {
  const [acao, setAcao] = useState<'entregar' | 'vender' | null>(null);
  const filhos = herdeirosDaReliquia69(vida);
  return (
    <article className="rel69" data-reliquia={x.id}>
      <Desenho x={x} />
      <div>
        <h3>{cap(x.nome)}</h3>
        <Donos x={x} />
        {x.viu.length > 0 && <details className="detalhes"><summary>O que já viveu ({x.viu.length})</summary><ul>{x.viu.map((y, k) => <li key={k}>{y.ano}, com {y.com}: {y.texto}</li>)}</ul></details>}
        <p className="nota">{x.usando ? 'Está com você: os marcos da sua vida ficam na história dele.' : 'Na gaveta. Se você levar, os marcos da sua vida entram na história dele.'}</p>
        <div className="grupo-acoes grupo-acoes--linha">
          <BotaoAcao vida={vida} agir={agir} acao={op({ acao: x.usando ? 'guardar' : 'usar', id: x.id })} variante="secundario">{x.usando ? 'Pôr na gaveta' : 'Levar com você'}</BotaoAcao>
          {filhos.length > 0 && <button type="button" className="botao botao--discreto" aria-expanded={acao === 'entregar'} onClick={() => setAcao(acao === 'entregar' ? null : 'entregar')}>Entregar a um filho</button>}
          <button type="button" className="botao botao--discreto" aria-expanded={acao === 'vender'} onClick={() => setAcao(acao === 'vender' ? null : 'vender')}>Vender</button>
        </div>
        {acao === 'entregar' && <div className="grupo-acoes grupo-acoes--linha">{filhos.map(p => <BotaoAcao key={p.id} vida={vida} agir={agir} acao={op({ acao: 'entregar', id: x.id, pessoa: p.id })} variante="principal">{`Entregar a ${p.nome}`}</BotaoAcao>)}</div>}
        {acao === 'vender' && <div><p className="nota">{x.donos.length > 1 ? 'Sai da família para sempre, e os filhos vão se lembrar disso.' : 'Sai da família para sempre.'}</p><BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'vender', id: x.id })} variante="principal">{`Vender por ${dinheiroCurto(valorDaReliquia69(vida, x))}`}</BotaoAcao></div>}
      </div>
    </article>
  );
}

export function Reliquias69({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const minhas = reliquias69De(vida), fora = reliquiasEntregues69(vida), podem = candidatos69(vida);
  if (!minhas.length && !fora.length && !podem.length) return null;
  return (
    <Secao titulo="Objetos de família">
      <div className="rels69">
        {minhas.map(x => <Uma key={x.id} vida={vida} agir={agir} x={x} />)}
        {fora.map(x => <article key={x.id} className="rel69"><Desenho x={x} /><div><h3>{cap(x.nome)}</h3><Donos x={x} /><p className="nota">Está com {vida.pessoas[x.com!]?.nome}.</p></div></article>)}
      </div>
      {podem.length > 0 && <details className="detalhes"><summary>Tornar um acessório seu objeto de família</summary><p className="nota">Ele sai do guarda-roupa e passa a guardar a história de quem usar.</p><div className="grupo-acoes grupo-acoes--linha">{podem.map(c => <BotaoAcao key={c.id} vida={vida} agir={agir} acao={op({ acao: 'marcar', item: c.id })} variante="secundario">{c.nome}</BotaoAcao>)}</div></details>}
    </Secao>
  );
}
