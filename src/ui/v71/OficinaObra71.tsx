/** VIDA 71 · a obra na tela: a visita, o orçamento, a surpresa, o acabamento e a entrega. */
import type { Oficina71 as Ofi } from '../../motor/v71/oficinaComum71';
import { bolso71, fimObra71, obra71, olhado71, passoObra71, prazoObra71, precos71, type Obra71 } from '../../motor/v71/oficinaObra71';
import type { Oficio71 } from '../../motor/v71/dados/oficinaObra71';
import { BotaoAcao } from '../comum';
import { useNoLugar71 } from './pecas71';
import { A, Pede71, Rosto, type P71 } from './pecasOficina71';

/** O desenho anda com a obra: 0 na visita, 1 no meio, 2 no acabamento, 3 pronta. */
function Cena({ of, k }: { of: Oficio71; k: number }) {
  return <svg className="obra71" viewBox="0 0 360 150" role="img" aria-label={['O lugar, antes de começar', 'A obra no meio', 'Quase pronto', 'Pronto'][k]}>
    <rect width="360" height="150" className="ofi-parede71" /><rect y="120" width="360" height="30" className="ofi-chao71" />
    {of === 'marceneiro' && <><rect x="40" y="86" width="280" height="10" rx="2" fill="#8a6239" /><path d="M60 96v28M300 96v28" stroke="#6d4b2a" strokeWidth="10" />
      <path d="M20 22h70M32 22v26M52 22v18M72 22v32" stroke="#5a5f64" strokeWidth="4" strokeLinecap="round" />
      {k === 0 ? <g fill="#c79a62"><rect x="110" y="78" width="140" height="8" /><rect x="120" y="70" width="120" height="8" fill="#b88850" /></g>
        : <g stroke="#7a5430" strokeWidth="2" fill="#c79a62"><rect x="130" y="26" width="10" height="60" /><rect x="220" y="26" width="10" height="60" />{k > 1 && <rect x="126" y="20" width="108" height="8" />}<rect x="140" y="52" width="80" height="6" />{k > 2 && <><rect x="140" y="30" width="80" height="22" fill="#d9b27c" /><rect x="140" y="58" width="80" height="26" fill="#d9b27c" /><circle cx="180" cy="42" r="2.500" /><circle cx="180" cy="71" r="2.500" /></>}</g>}</>}
    {of === 'pedreiro' && <><g stroke="#7e3f2b" strokeWidth="1.500" fill="#b9694a">{Array.from({ length: [2, 4, 6, 6][k] }, (_, l) => Array.from({ length: 8 }, (_, c) => <rect key={`${l}-${c}`} x={62 + c * 28 + (l % 2 ? 14 : 0)} y={106 - l * 15} width="28" height="15" />))}</g>
      {k === 3 && <rect x="58" y="28" width="246" height="93" fill="#e9e1d0" stroke="#b8ad97" strokeWidth="2" />}
      {k < 3 && <><path d="M40 18v98" stroke="#4d5358" strokeWidth="1.500" /><path d="M35 108h10l-5 13z" fill="#4d5358" /><path d="M312 120l6-26h28l6 26z" fill="#5f666c" /></>}</>}
    {of === 'eletricista' && <><rect x="40" y="34" width="70" height="82" rx="4" fill="#8d949a" stroke="#5a6066" strokeWidth="2" />{[0, 1, 2, 3].map(n => <rect key={n} x={50 + (n % 2) * 28} y={46 + Math.floor(n / 2) * 32} width="20" height="24" rx="2" fill={k > n % 3 ? '#2f6f4f' : '#33383d'} />)}
      <path d={k === 0 ? 'M110 60h60q14 0 14 14v8' : 'M110 60h150v-24'} stroke="#b8482f" strokeWidth="4" fill="none" strokeLinecap="round" />{k > 0 && <path d="M110 72h158v-36" stroke="#2f5f9a" strokeWidth="4" fill="none" />}
      {k === 3 && <circle cx="264" cy="44" r="38" fill="#ffd96a" opacity="0.450" />}<circle cx="264" cy="46" r="15" fill={k === 3 ? '#ffe9a6' : '#d5dadd'} stroke="#767c81" strokeWidth="2" /><rect x="257" y="26" width="14" height="10" fill="#6b7176" /></>}
    {of === 'encanador' && <><g fill="none" stroke="#7d8890" strokeWidth="14"><path d="M0 40h120v50h70" /><path d="M210 90h70V0" /></g><g fill="#5d676e"><rect x="108" y="28" width="24" height="24" rx="3" /><rect x="268" y="78" width="24" height="24" rx="3" /></g>
      {k > 1 ? <rect x="184" y="80" width="34" height="20" rx="3" fill="#b07b3a" /> : null}{k < 2 && <g fill="#4d93c4"><path d="M200 98q-7 10 0 14 7-4 0-14z" /><ellipse cx="200" cy="124" rx={k ? 22 : 42} ry="5" /></g>}</>}
  </svg>;
}
const ETAPA: Record<Obra71['et'], number> = { visita: 0, preco: 0, obra: 1, acab: 2, fim: 3 };

export function ObraEmAndamento71({ vida, agir, o }: P71 & { o: Ofi }) {
  const s = o.obra!, d = obra71(s.id)!, p = passoObra71(vida, o), z = prazoObra71(s), visita = s.et === 'visita', falta = s.olha - s.feitos.length, { agirAqui, texto } = useNoLugar71(agir);
  return <section className="bloco71 topo71"><h3 tabIndex={-1}><span>{d.t}</span></h3>
    <div className="duas71 duas71--ofi"><div>
      <Cena of={d.of} k={ETAPA[s.et]} />
      <div className="quem71"><Rosto vida={vida} g={s.g} /><p><b>{s.g.nome}, {s.g.idade} anos, {d.oficio}</b>{visita && !s.feitos.length && <><br />{d.chega.replace(/\{c\}/g, s.g.nome)}</>}</p></div>
      {visita && !s.feitos.length && <p className="fala71">“{d.fala}”</p>}
      {s.feitos.length > 0 && s.et !== 'fim' && <ul className="pistas71 pistas71--ofi">{s.feitos.map(n => <li key={n}><b>{d.olhar[n][0].replace(/\{c\}/g, s.g.nome)}</b>{olhado71(vida, s, n)}</li>)}</ul>}
    </div><div>
      {visita && <>
        {falta > 0 && <><h4 className="linha-horas71">A visita <span className="conta71">dá para olhar mais {falta === 1 ? 'uma coisa' : `${falta} coisas`}</span></h4>
          <div className="provas71">{d.olhar.map(([nome], n) => s.feitos.includes(n) ? null : <BotaoAcao key={n} vida={vida} agir={agirAqui} acao={A({ acao: 'olhar', n })}><b>{nome.replace(/\{c\}/g, s.g.nome)}</b></BotaoAcao>)}</div></>}
        {s.feitos.length > 0 && <><h4>O orçamento</h4><p>{bolso71(s)}</p>
          <div className="opcoes68">{precos71(vida, s).map(x => <BotaoAcao key={x.n} vida={vida} agir={agirAqui} acao={A({ acao: 'preco', n: x.n })}><b>{x.rotulo}</b><small>{x.ef}</small></BotaoAcao>)}</div></>}
      </>}
      {!visita && s.et !== 'fim' && <p className="linha-horas71"><span>Dias de obra</span><span className="conta71">{z.gastos} previstos; você prometeu {z.prometidos}</span></p>}
      {(s.et === 'obra' || s.et === 'acab') && texto && <p role="status">{texto}</p>}
      {p && <Pede71 key={p.chave} vida={vida} agir={agirAqui} p={p} acao="obra" titulo={s.et === 'obra' ? 'No meio da obra' : 'O acabamento'} />}
      {s.et === 'fim' && <><ul className="pistas71 pistas71--ofi">{fimObra71(vida, o).map((x, k) => <li key={k}>{x}</li>)}</ul><p className="nota">{s.tarde ? `Foram ${z.gastos} dias, e você prometeu ${z.prometidos}.` : `Entregue em ${z.gastos} dias, dentro do prometido.`} Se aguentar, {s.g.nome} volta com outra ideia. Se não aguentar, volta antes.</p></>}
    </div></div>
  </section>;
}
