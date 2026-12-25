/** VIDA 70 · a tela: a festa que você organiza (motivo, lugar, convidados, mesas, o dia). O plano mora aqui até a festa sair. */
import { useEffect, useRef, useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { listaNatural } from '../../motor/texto';
import { avisosDasMesas70, cenasDaFesta70, convidaveis70, custoDaFesta70, distribuir70, esquecidos70, lugaresDaFesta70, motivosDaFesta70, sobreConvidado70, sugeridos70, type OpFesta70 } from '../../motor/v70/festa70';
import { EXTRAS70, LUGARES70, type ExtraDaFesta70, type Lugar70 } from '../../motor/v70/dadosFesta70';
import { preco70 } from '../../motor/v70/efeitos70';
import { BotaoAcao, Secao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Decisoes68 } from '../v68/Decisoes68';
import { acao70, Passos70, Rosto70 } from './pecasLar70';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void };
const A = (op: object) => acao70({ o: 'festa70', ...op } as OpFesta70);
const PASSOS = ['Motivo', 'Lugar', 'Convidados', 'Mesas', 'O dia'];
const NOMES_MESA = ['A sua mesa', 'Perto da cozinha', 'Perto da música'];

export function Festa70({ vida, agir, abrirPessoa }: P) {
  const x = vida.festa70, dia = x?.dia;
  if (idade(vida) < 14 || vida.justica?.prisao) return null;
  const passadas = x?.passadas ?? [];
  const ocupado = dia || (passadas[passadas.length - 1]?.t === vida.t);
  const motivos = ocupado ? [] : motivosDaFesta70(vida);
  if (!motivos.length && !dia && !passadas.length) return null;
  return (
    <Secao titulo="Dar uma festa" recolhivel aberta={!!dia || !!x?.aberta}>
      {dia ? <ODia vida={vida} agir={agir} abrirPessoa={abrirPessoa} /> : ocupado ? <p className="nota">A festa deste ano já foi. A próxima, só no ano que vem.</p> : motivos.length > 0 && <Planejar key={vida.t} vida={vida} agir={agir} />}
      {passadas.length > 0 && <details className="detalhes"><summary>As festas que você já deu ({passadas.length})</summary><ul>{[...passadas].reverse().slice(0, 12).map((p, k) => <li key={k}><b>{p.motivo}</b>, em {anoDe(p.t)}. {p.pessoas.length} {p.pessoas.length === 1 ? 'pessoa' : 'pessoas'}.</li>)}</ul></details>}
    </Secao>
  );
}

function Planejar({ vida, agir }: P) {
  const motivos = motivosDaFesta70(vida), lugares = lugaresDaFesta70(vida);
  const [passo, setPasso] = useState(0);
  const [chave, setChave] = useState(motivos.find(m => m.verba > 0)?.chave ?? motivos[0].chave);
  const [lugar, setLugar] = useState<Lugar70>(lugares[0]);
  const [extras, setExtras] = useState<ExtraDaFesta70[]>([]);
  const motivo = motivos.find(m => m.chave === chave) ?? motivos[0];
  const [ids, setIds] = useState<string[]>(() => sugeridos70(vida, motivo.tipo));
  const [mesas, setMesas] = useState<string[][]>([[], [], []]);
  const titulo = useRef<HTMLHeadingElement>(null), primeira = useRef(true);
  useEffect(() => { if (primeira.current) { primeira.current = false; return; } titulo.current?.focus({ preventScroll: true }); titulo.current?.scrollIntoView?.({ block: 'nearest' }); }, [passo]);
  const gente = convidaveis70(vida, motivo.tipo), lista = gente.filter(p => ids.includes(p.id)), L = LUGARES70[lugar];
  const total = custoDaFesta70(vida, lugar, extras, ids.length), seu = Math.max(0, total - motivo.verba);
  const ir = (n: number) => { if (n === 3) setMesas(distribuir70(ids)); setPasso(n); };
  const mover = (id: string) => setMesas(ms => { const k = ms.findIndex(m => m.includes(id)); return ms.map((m, j) => (j === k ? m.filter(y => y !== id) : j === (k + 1) % 3 ? [...m, id] : m)); });
  const fora = esquecidos70(vida, ids, motivo.tipo);
  const falta = ids.length < 3 ? 'Convide pelo menos 3 pessoas.' : ids.length > L.cabem ? `${L.nome}, cabem ${L.cabem}. Tire ${ids.length - L.cabem} ou troque o lugar.` : '';
  return (
    <div className="festa70">
      <Passos70 passos={PASSOS} atual={passo} />
      <p className="saldo70"><span>{motivo.titulo}</span><b>{dinheiroCheio(seu)}</b></p>
      {motivo.verba > 0 && <p className="nota">A festa toda custa {dinheiroCheio(total)}. {dinheiroCheio(motivo.verba)} já estão pagos.</p>}
      <h3 ref={titulo} tabIndex={-1}>{['O que se comemora?', 'Onde vai ser?', 'Quem vem?', 'Quem senta com quem?'][passo]}</h3>
      {passo === 0 && <div className="convida70">{motivos.map(m => <Marcar key={m.chave} on={m.chave === chave} ao={() => { setChave(m.chave); setIds(sugeridos70(vida, m.tipo)); }} titulo={m.titulo} sub={m.sobre} />)}</div>}
      {passo === 1 && <>
        <div className="convida70">{lugares.map(l => <Marcar key={l} on={l === lugar} ao={() => setLugar(l)} titulo={LUGARES70[l].nome} sub={`${dinheiroCheio(preco70(vida, LUGARES70[l].preco))}, cabem ${LUGARES70[l].cabem}. ${LUGARES70[l].sobre}`} />)}</div>
        <h3>O que mais?</h3>
        <div className="convida70">{(Object.keys(EXTRAS70) as ExtraDaFesta70[]).map(e => <Marcar key={e} on={extras.includes(e)} ao={() => setExtras(extras.includes(e) ? extras.filter(y => y !== e) : [...extras, e])} titulo={EXTRAS70[e].nome} sub={`${dinheiroCheio(preco70(vida, EXTRAS70[e].preco))}. ${EXTRAS70[e].sobre}`} />)}</div>
      </>}
      {passo === 2 && <>
        <p>{ids.length} {ids.length === 1 ? 'pessoa' : 'pessoas'} na lista. {L.nome}, cabem {L.cabem}.</p>
        <div className="convida70">{gente.map(p => <Marcar key={p.id} on={ids.includes(p.id)} ao={() => setIds(ids.includes(p.id) ? ids.filter(y => y !== p.id) : [...ids, p.id])} titulo={p.nome} sub={sobreConvidado70(vida, p, lista)} rosto={<Rosto70 vida={vida} p={p} t={40} />} />)}</div>
        {fora.length > 0 && <p className="aviso70">{listaNatural(fora.map(p => p.nome))} {fora.length > 1 ? 'vão' : 'vai'} saber da festa por outra pessoa.</p>}
      </>}
      {passo === 3 && <>
        <p className="nota">Um toque leva a pessoa para a próxima mesa.</p>
        <div className="mesas70">{mesas.map((m, k) => (
          <section key={k} className="mesa70" aria-label={NOMES_MESA[k]}><h3>{NOMES_MESA[k]}</h3><div>{m.map(id => { const p = vida.pessoas[id]; return p && <button key={id} type="button" className="botao botao--discreto" aria-label={`${p.nome}: levar para ${NOMES_MESA[(k + 1) % 3].toLowerCase()}`} onClick={() => mover(id)}><span className="convida70__dentro"><Rosto70 vida={vida} p={p} t={36} />{p.nome}</span></button>; })}</div></section>
        ))}</div>
        <div aria-live="polite">{avisosDasMesas70(vida, mesas, extras).map(a => <p key={a} className="aviso70">{a}</p>)}</div>
      </>}
      {passo >= 2 && falta && <p className="aviso70">{falta}</p>}
      <div className="grupo-acoes grupo-acoes--linha">
        {passo > 0 && <button type="button" className="botao botao--discreto" onClick={() => ir(passo - 1)}>Voltar: {PASSOS[passo - 1].toLowerCase()}</button>}
        {passo < 3 ? <button type="button" className="botao botao--principal" disabled={passo === 2 && !!falta} onClick={() => ir(passo + 1)}>Seguir: {PASSOS[passo + 1].toLowerCase()}</button>
          : <BotaoAcao vida={vida} agir={agir} variante="principal" acao={A({ acao: 'fazer', motivo: motivo.chave, lugar, extras, mesas })}>{seu > 0 ? `Fazer a festa por ${dinheiroCheio(seu)}` : 'Fazer a festa'}</BotaoAcao>}
      </div>
    </div>
  );
}

function Marcar({ on, ao, titulo, sub, rosto }: { on: boolean; ao: () => void; titulo: string; sub: string; rosto?: React.ReactNode }) {
  return <button type="button" className={`botao ${on ? 'botao--principal' : 'botao--secundario'}`} aria-pressed={on} onClick={ao}><span className="convida70__dentro">{rosto}<span><b>{titulo}</b><small>{sub}</small></span></span></button>;
}

function ODia({ vida, agir }: P) {
  const d = vida.festa70!.dia!, cenas = cenasDaFesta70(vida), nomes = (ids: string[]) => listaNatural(ids.map(id => vida.pessoas[id]?.nome).filter(Boolean));
  const acabou = cenas.every(c => c.feito);
  return (
    <div className="festa70">
      <Passos70 passos={PASSOS} atual={4} />
      <p><b>{d.motivo}</b>, {LUGARES70[d.lugar].onde}. {d.vieram.length} {d.vieram.length === 1 ? 'pessoa veio' : 'pessoas vieram'}{d.faltaram.length ? `; ${nomes(d.faltaram)} não` : ''}.</p>
      <Decisoes68 vida={vida} agir={agir} titulo="No meio da festa" itens={cenas.map(c => ({
        id: `${c.id}-${d.t}`, titulo: c.titulo, sobre: c.quem.length ? listaNatural(c.quem.map(p => p.nome)) : undefined, feito: c.feito,
        corpo: <>{c.quem.length > 0 && <div className="comodo70__rostos">{c.quem.map(p => <Rosto70 key={p.id} vida={vida} p={p} t={64} />)}</div>}<p>{c.texto}</p></>,
        opcoes: c.opcoes.map(o => ({ id: o.id, rotulo: o.rotulo, efeito: o.efeito, acao: A({ acao: 'cena', id: c.id, opcao: o.id }) }))
      }))} />
      {acabou && <section className="diario70"><h3>O que ficou</h3><ul>{[...d.ficou, `Quem veio se aproximou de você: ${nomes(d.vieram.slice(0, 6))}${d.vieram.length > 6 ? ' e mais gente' : ''}.`].map((f, k) => <li key={k}>{f}</li>)}</ul></section>}
    </div>
  );
}
