/** VIDA 71 · a viagem do caminhão (a rota, o relógio, o sono, a carga) e a gente da linha de ônibus. */
import type { Vida } from '../../motor/tipos';
import { paisDaVida } from '../../motor/mundo/vida';
import { anoDe } from '../../motor/tempo';
import { LINHAS59, ESCALAS59 } from '../../motor/v59/onibus59';
import type { Oficina71 as Ofi } from '../../motor/v71/oficinaComum71';
import { andar71, eventoVia71, fimVia71, leiDoDescanso71, prazoVia71, premioVia71, viagem71, type Via71 } from '../../motor/v71/oficinaVia71';
import { caminho71, conhecidos71, FOLGA71, linhaDe71 } from '../../motor/v71/oficinaLinha71';
import { dizEf71 } from '../../motor/v71/oficinaBase71';
import { BotaoAcao } from '../comum';
import { COMPRIMENTO66 } from '../ilustracao/pesados66';
import { Decisoes68 } from '../v68/Decisoes68';
import { DesenhoPesado66 } from '../v66/DesenhoPesado66';
import { useNoLugar71 } from './pecas71';
import { A, Pede71, Quem, Rosto, type P71 } from './pecasOficina71';

/** A rota inteira: as paradas, as horas entre elas, onde há cama. O caminhão está na parada de agora. */
function Rota({ x }: { x: Via71 }) {
  const d = viagem71(x.id)!, n = d.paradas.length, px = (k: number) => 24 + k * (312 / (n - 1)), L = COMPRIMENTO66[d.corpo] * 0.46;
  const cx = Math.min(356 - L / 2, Math.max(4 + L / 2, px(x.at)));
  return <div className="rota71">
    <svg viewBox="0 0 360 150" role="img" aria-label={`Parada ${x.at + 1} de ${n}`}>
      <rect width="360" height="96" className="rota-ceu71" /><path d="M0 96V66l48-22 40 18 54-34 62 40 44-20 52 24 60-20v44z" className="rota-serra71" />
      <rect y="84" width="360" height="24" fill="#4c5157" /><path d="M0 96h360" stroke="#e8d9a0" strokeWidth="2" strokeDasharray="14 12" />
      <path d={`M${px(0)} 126H${px(n - 1)}`} className="rota-fio71" /><path d={`M${px(0)} 126H${px(x.at)}`} className="rota-feito71" />
      {d.paradas.map((p, k) => <g key={k}>
        <circle cx={px(k)} cy="126" r={k === x.at ? 8 : 5} className={k <= x.at ? 'rota-ja71' : 'rota-falta71'} />
        {k > 0 && <text x={(px(k) + px(k - 1)) / 2} y="120" className="rota-h71">{p[1]} h</text>}
        {p[2] > 0 && <path d={`M${px(k) - 8} 148v-8M${px(k) - 8} 145h16v3M${px(k) - 4} 142h11v3`} className={p[2] === 2 ? 'rota-cama71' : 'rota-cama71 rota-cama71--ruim'} />}
      </g>)}
    </svg>
    <div className="rota71__carro" style={{ left: `${(cx / 360) * 100}%`, width: `${(240 * 0.46 / 360) * 100}%` }}><DesenhoPesado66 modelo={d.corpo} semente={x.id} largura={110} /></div>
  </div>;
}
const Medida = ({ nome, diz, k, ruim }: { nome: string; diz: string; k: number; ruim?: boolean }) => <div className={`med71${ruim ? ' med71--ruim' : ''}`}><span>{nome}<b>{diz}</b></span><i aria-hidden="true"><i style={{ width: `${Math.round(Math.min(1, Math.max(0, k)) * 100)}%` }} /></i></div>;

export function Viagem71({ vida, agir, o }: P71 & { o: Ofi }) {
  const x = o.via!, d = viagem71(x.id)!, prazo = prazoVia71(o, d), e = eventoVia71(vida, o), aqui = d.paradas[x.at], prox = d.paradas[x.at + 1], lei = leiDoDescanso71(paisDaVida(vida), anoDe(vida.t));
  const { agirAqui } = useNoLugar71(agir), nome = (s: string) => s.replace('{c}', x.g.nome), falta = d.paradas.slice(x.at + 1).reduce((s, p) => s + p[1], 0);
  return <section className="bloco71 topo71"><h3 tabIndex={-1}><span>{d.t}</span></h3>
    <div className="duas71 duas71--ofi"><div>
      <Rota x={x} />
      {!x.saiu && <div className="quem71"><Rosto vida={vida} g={x.g} /><p><b>{x.g.nome}, {x.g.idade} anos, {d.oficio}</b><br />{nome(d.chega)}</p></div>}
      <div className="meds71">
        <Medida nome="Relógio" diz={`${x.rel} de ${prazo} h`} k={x.rel / prazo} ruim={x.rel + falta > prazo} />
        <Medida nome="Desde a última cama" diz={`${x.s} h`} k={x.s / 16} ruim={x.s > 11} />
        <Medida nome="Carga" diz={x.cg >= 80 ? 'inteira' : x.cg >= 60 ? 'sentiu a estrada' : 'em mau estado'} k={x.cg / 80} ruim={x.cg < 60} />
      </div>
    </div><div>
      {x.fim ? <><p role="status">{fimVia71(vida, o)}</p><p className="nota">{x.fim === 'bom' ? 'No prazo, com a carga bem.' : x.fim === 'tarde' ? `Foram ${x.rel} h, e o prazo era ${prazo}.` : 'A carga não aguentou o caminho.'}</p></> : <>
        {(!e || x.ev === 'liga') && <h4>{x.at === 0 ? 'Antes de sair' : nome(aqui[0])}</h4>}
        {x.ult && <p role="status">{x.ult}</p>}
        {e ? <Pede71 key={e.chave} vida={vida} agir={agirAqui} p={e} acao="via" titulo={x.ev === 'liga' ? 'Ligaram de casa' : 'Na parada'} /> : <>
          {prox && <p>A seguir: {nome(prox[0]).replace(/^(O|A|Os|As) /, y => y.toLowerCase())}, a {prox[1]} h. Até o fim são {falta} h de volante{prazo - x.rel - falta >= 0 ? `, com ${prazo - x.rel - falta} h de sobra` : ', mais do que o prazo permite'}.</p>}
          <div className="opcoes68">{andar71(x).map(y => <BotaoAcao key={y.n} vida={vida} agir={agirAqui} acao={A({ acao: 'andar', n: y.n })}><b>{y.rotulo}</b><small>{y.ef}</small></BotaoAcao>)}</div>
        </>}
        {!x.saiu && <p className="nota">{lei ? `${lei} ` : ''}No prazo: {dizEf71(vida, d.rumo === 'perto' ? { ...premioVia71.bom, k: premioVia71.bom.k! / 2 } : premioVia71.bom).replace(/^E/, 'e')}</p>}
      </>}
    </div></div>
  </section>;
}

/** O interior do ônibus: quem você já conhece está sentado; os outros são sombra. */
function Onibus({ vida, o }: { vida: Vida; o: Ofi }) {
  return <div className="bus71" role="img" aria-label="O ônibus visto de dentro"><div className="bus71__janelas" aria-hidden="true">{[0, 1, 2, 3].map(k => <span key={k} />)}</div>
    <ul>{(o.bus?.gente ?? []).map(g => <li key={g.id}><Rosto vida={vida} g={g.g} t={64} /><b>{g.g.nome}</b></li>)}</ul></div>;
}
export function Linha71({ vida, agir, o }: P71 & { o: Ofi }) {
  const b = o.bus!, l = linhaDe71(vida), w = caminho71(vida, o);
  const itens = conhecidos71(vida, o).map(p => ({ id: p.chave, titulo: p.titulo, corpo: <Quem vida={vida} p={p} />, opcoes: p.ops.map(y => ({ id: String(y.i), rotulo: y.rotulo, efeito: y.ef, acao: A({ acao: 'linha', g: p.n, n: y.i }) })) }));
  return <section className="bloco71 topo71"><h3 tabIndex={-1}><span>A gente da sua linha</span></h3>
    <div className="duas71 duas71--ofi"><div>
      <Onibus vida={vida} o={o} />
      {!itens.length && <p className="nota">Quem sobe depende d{LINHAS59[l.linha].nome} e d{ESCALAS59[l.escala].nome}. Se você pedir outra, no ano que vem entram outras pessoas.</p>}
    </div><div>
      <Decisoes68 vida={vida} agir={agir} titulo="Passageiros" itens={itens} />
      {b.hoje.length > 0 && <><h4 className="linha-horas71">A viagem deste ano <span className="conta71">{b.min} min de atraso; a garagem aceita {FOLGA71}</span></h4>
        <Decisoes68 vida={vida} agir={agir} titulo={null} itens={w ? [{ id: w.chave, titulo: w.titulo, corpo: <p>{w.texto}</p>, opcoes: w.ops.map(y => ({ id: String(y.i), rotulo: y.rotulo, efeito: y.ef, acao: A({ acao: 'caminho', n: y.i }) })) }] : []} />
        {!w && <p className="nota">{b.min <= FOLGA71 ? 'Você fechou a viagem no horário.' : `Você fechou a viagem com ${b.min} minutos de atraso.`}</p>}</>}
    </div></div>
  </section>;
}
