/** VIDA 71 · a tela de quem ensina: os alunos, o que o ano pede (o caso, o espetáculo, o recital, o campeonato) e o rumo. */
import { useState } from 'react';
import { ALTURA71, CARGAS71, casoTurma71, cfgTurma71, chancePeca71, peca71, turmaDe71, type OpTurma71, type Turma71 as EstadoT } from '../../motor/v71/turma71';
import { ofTurma71, type OfTurma71 } from '../../motor/sistemas/portas71';
import { FOCOS71, TEMAS_DANCA } from '../../motor/v71/dados/danca71';
import { JEITOS71 } from '../../motor/v71/dados/bola71';
import { BotaoAcao } from '../comum';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { acao71, Bloco71, Opcoes71, type Extras71, type P71 } from './pecasPalco71';
import { Gente71, Rumo71 } from './pecasFio71';

const op = (x: OpTurma71 extends infer T ? T extends OpTurma71 ? Omit<T, 'o'> : never : never) => ({ o: 'turma71', ...x } as OpTurma71);
const TX: Record<OfTurma71, { quem: string; ano: string; oque: string; gente: string; abre: string; bot: string; x: string }> = {
  treino: { quem: 'Os alunos', ano: 'A academia', oque: 'O que o ano trouxe', gente: 'Quem treina com você', abre: 'O primeiro treino', bot: 'Abrir o caderno de treinos', x: 'Dois alunos querem coisas bem diferentes de você. Cada um tem meta, prazo e desculpa.' },
  danca: { quem: 'Os alunos', ano: 'O espetáculo', oque: 'O tema, o ensaio e quem vai na frente', gente: 'Quem dança com você', abre: 'A sala com espelho', bot: 'Abrir a sala', x: 'O chão está encerado, o espelho tem uma marca de testa, e já há gente na porta.' },
  musica: { quem: 'Os alunos', ano: 'O recital', oque: 'A peça de cada um', gente: 'Quem toca com você', abre: 'A primeira aula', bot: 'Abrir a estante de partituras', x: 'Dois alunos, dois instrumentos e um vizinho que ainda não sabe.' },
  bola: { quem: 'Os alunos', ano: 'O campeonato', oque: 'Quem joga e o jogo que decide', gente: 'De quem você cuida mais de perto', abre: 'O campinho', bot: 'Pendurar o apito no pescoço', x: 'Uma bola boa, três murchas e um monte de crianças que querem ser atacantes.' }
};

export function Turma71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const of = ofTurma71(vida), h = turmaDe71(vida);
  if (!of) return null;
  const t = TX[of], cfg = h && cfgTurma71(h);
  const convite = <Bloco71 t={t.abre}><p>{t.x}</p><BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'comecar' }))}>{t.bot}</BotaoAcao></Bloco71>;
  return <div className="palco71"><Partes67 chave="alunos71" rotulo="Partes do trabalho de quem ensina" padrao="gente" nivel={3} partes={[
    { id: 'gente' as const, rotulo: t.quem, oque: 'O que cada um quer e como anda', conta: h ? h.fios.filter(x => vida.t >= x.tp).length : 0, ver: () => !h ? convite : <Gente71 vida={vida} agir={agir} h={h} cfg={cfg!} titulo={t.gente} op={(i, k) => op({ acao: 'aluno', i, op: k })} extra={of === 'treino' ? (x, i) => <><div className="fichas71" role="group" aria-label={`A carga de ${x.g.nome}`}>{CARGAS71.map((c, k) => <button key={c.t} type="button" aria-pressed={(x.c ?? 1) === k} onClick={() => agir(acao71(op({ acao: 'carga', i, c: k })))}>{c.t}</button>)}</div><small>{CARGAS71[x.c ?? 1].x}</small></> : undefined} /> },
    ...(h ? [
      { id: 'ano' as const, rotulo: t.ano, oque: t.oque, conta: h.ano.feito ? 0 : 1, ver: () => <OAno key={h.ano.t} vida={vida} agir={agir} h={h} /> },
      { id: 'rumo' as const, rotulo: 'O rumo', oque: 'Com quem você trabalha', ver: () => <Rumo71 vida={vida} agir={agir} h={h} cfg={cfg!} op={id => op({ acao: 'rumo', id })}
        porta={of === 'bola' ? <p className="nota71f">Com três anos de escolinha, um clube já aceita você na comissão técnica. As vagas aparecem em Procurar trabalho.</p> : undefined}>
        {h.feitos.length > 0 && <Bloco71 t={{ treino: '', danca: 'Os seus espetáculos', musica: 'Os seus recitais', bola: 'Os campeonatos' }[of]}><ul className="falas71">{h.feitos.slice(0, 6).map(x => <li key={x.ano}><b>{x.ano}</b>: {x.t}{of === 'bola' ? '' : x.n >= 80 ? ', com a plateia de pé' : x.n >= 62 ? ', bem aplaudido' : ', com palmas curtas'}</li>)}</ul></Bloco71>}
      </Rumo71> }
    ] : []),
    ...extras
  ]} /></div>;
}
type T = P71 & { h: EstadoT };

function OAno({ vida, agir, h }: T) {
  if (h.of === 'danca') return <Espetaculo vida={vida} agir={agir} h={h} />;
  if (h.of === 'musica') return <Recital vida={vida} agir={agir} h={h} />;
  const c = casoTurma71(vida, h);
  if (h.of === 'bola' && h.ano.jeito === undefined && !h.ano.feito) return <Bloco71 t="A folha do campeonato"><Campinho h={h} /><p>Doze jogos aos sábados. Antes do primeiro, a turma quer saber quem joga.</p><Opcoes71 vida={vida} agir={agir} itens={JEITOS71.map((j, k) => ({ id: `${k}`, r: j.t, ef: j.x, op: op({ acao: 'jeito', j: k }) }))} /></Bloco71>;
  if (h.ano.feito) return <Bloco71 t={h.of === 'bola' ? h.ano.nota === 1 ? 'Campeões' : `${h.ano.nota}º lugar` : 'Foi assim'}>{h.of === 'bola' && <Campinho h={h} />}<p role="status">{h.ano.feito}</p></Bloco71>;
  return c ? <><Decisoes68 vida={vida} agir={agir} titulo={null} itens={[{ id: `ano${h.ano.t}${h.ano.ofertas[0]}`, titulo: c.t, corpo: <>{h.of === 'bola' && <Campinho h={h} />}<p>{c.x}</p></>, opcoes: c.ops.map(o => ({ id: `${o.op}`, rotulo: o.r, efeito: o.ef, acao: acao71(op({ acao: h.of === 'bola' ? 'jogo' : 'caso', op: o.op })) })) }]} /></> : <Bloco71 t="Um ano calmo"><p>Os aparelhos estão no lugar, e ninguém perdeu a chave do armário.</p></Bloco71>;
}
/** O quadro do treinador: os nomes nas posições. */
function Campinho({ h }: { h: EstadoT }) {
  return <svg className="ofi71" viewBox="0 0 360 150" role="img" aria-label={`O quadro do campo, com ${h.fios.map(x => x.g.nome).join(' e ')}`}>
    <rect x="2" y="2" width="356" height="146" rx="8" fill="#2f6b45" /><g fill="none" stroke="#dcefe2" strokeWidth="2"><rect x="14" y="12" width="332" height="126" /><path d="M180 12v126M14 45h42v60H14M346 45h-42v60h42" /><circle cx="180" cy="75" r="24" /></g>
    {h.fios.slice(0, 3).map((x, i) => { const cx = [98, 262, 180][i], cy = [42, 84, 112][i]; return <g key={x.id + x.t0}><circle cx={cx} cy={cy} r="10" fill="#f6d04d" stroke="#2b2413" strokeWidth="2" /><text x={cx} y={cy + 26} textAnchor="middle" style={{ fill: '#fff' }}>{x.g.nome}</text></g>; })}
  </svg>;
}

function Fichas({ legenda, itens, on, aoMudar }: { legenda: string; itens: string[]; on: number | null; aoMudar: (k: number) => void }) {
  return <fieldset className="regra71"><legend>{legenda}</legend><div className="fichas71">{itens.map((x, k) => <button key={x} type="button" aria-pressed={on === k} onClick={() => aoMudar(k)}>{x}</button>)}</div></fieldset>;
}
function Espetaculo({ vida, agir, h }: T) {
  const [tema, setTema] = useState(0), [foco, setFoco] = useState<number | null>(null), [frente, setFrente] = useState(h.fios.length);
  if (h.ano.feito) return <Bloco71 t={h.ano.nota! >= 80 ? 'A plateia de pé' : h.ano.nota! >= 62 ? 'Uma boa noite' : 'Uma noite torta'}><Palquinho n={h.fios.length} /><p role="status">{h.ano.feito}</p></Bloco71>;
  const ts = h.ano.ofertas.map(id => TEMAS_DANCA.find(x => x.id === id)!).filter(Boolean), t = ts[tema] ?? ts[0], a = h.fios[frente];
  if (!t) return null;
  return <Bloco71 t="O espetáculo do ano">
    <Palquinho n={h.fios.length} frente={a?.g.nome} />
    <div className="caderno71">{ts.map((x, k) => <button key={x.id} type="button" aria-pressed={t === x} onClick={() => setTema(k)}><b>{x.t}</b><small>{x.x}</small></button>)}</div>
    <Fichas legenda="No que o ensaio vai insistir" itens={FOCOS71.map(f => f.t)} on={foco} aoMudar={setFoco} />
    <Fichas legenda="Quem vai na frente" itens={[...h.fios.map(x => x.g.nome), 'A turma inteira']} on={frente} aoMudar={setFrente} />
    {a && <p className="nota71f">{a.p >= 55 ? `${a.g.nome} já segura uma sala.` : a.p >= 30 ? `${a.g.nome} aguenta, com o coração na boca.` : `${a.g.nome} ainda olha para os pés.`} Se a noite for boa, volta com mais vontade. Se não for, perde um pouco.</p>}
    {foco === null ? <p className="nota71f">Leia o tema: ele diz o que não pode falhar na noite.</p> : <BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'espetaculo', tema: t.id, foco, frente: a ? frente : -1 }))}>Abrir a cortina</BotaoAcao>}
  </Bloco71>;
}
function Palquinho({ n, frente }: { n: number; frente?: string }) {
  return <svg className="ofi71" viewBox="0 0 360 150" role="img" aria-label={frente ? `O palco, com ${frente} na frente` : 'O palco, com a turma inteira'}>
    <rect width="360" height="150" rx="8" fill="#241a2b" /><path d="M0 118h360v32H0z" fill="#8a5b36" /><path d="M0 0h46q-6 70 0 118H0zM360 0h-46q6 70 0 118h46z" fill="#a8323a" /><path d="M180 0L112 132h136z" fill="#ffe9a8" opacity="0.18" />
    {Array.from({ length: 6 + n }, (_, i) => { const x = 74 + i * (212 / (5 + n)); return <g key={i} fill="#d9b7d0" opacity="0.75"><circle cx={x} cy="78" r="6" /><path d={`M${x} 84l-9 26h18zM${x} 88l-11-14M${x} 88l11-14`} stroke="#d9b7d0" strokeWidth="3" /></g>; })}
    {frente && <g fill="#f6d04d"><circle cx="180" cy="80" r="9" /><path d="M180 89l-14 38h28zM180 95l-18-20M180 95l18-20" stroke="#f6d04d" strokeWidth="4" /><text x="180" y="145" textAnchor="middle" style={{ fill: '#fff' }}>{frente}</text></g>}
  </svg>;
}
function Recital({ vida, agir, h }: T) {
  const [esc, setEsc] = useState<number[]>([]), vale = h.fios.map((_, i) => esc[i] ?? 0);
  if (h.ano.feito) return <Bloco71 t={h.ano.nota! >= 64 ? 'Um recital para lembrar' : h.ano.nota! >= 45 ? 'Um recital honesto' : 'Um recital comprido'}><ul className="falas71" role="status">{(h.ano.linhas ?? [h.ano.feito]).map(x => <li key={x}>{x}</li>)}</ul></Bloco71>;
  if (!h.fios.length) return <Bloco71 t="O recital do ano"><p>Falta aluno para um recital.</p></Bloco71>;
  return <Bloco71 t="O recital do ano">
    <Pauta alturas={vale} nomes={h.fios.map(x => x.g.nome)} />
    <p>Cada um toca uma peça. A fácil quase sempre sai. A que está acima ensina mais, quando sai.</p>
    {h.fios.map((x, i) => <fieldset key={x.id + x.t0} className="regra71"><legend>{x.g.nome}: {peca71(vida, x, vale[i])}</legend><div className="fichas71">{ALTURA71.map((a, k) => <button key={a} type="button" aria-pressed={vale[i] === k} onClick={() => setEsc(h.fios.map((_, j) => (j === i ? k : vale[j])))}>{a}, {Math.round(chancePeca71(vida, x, k) * 100)}%</button>)}</div></fieldset>)}
    <BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'recital', esc: vale }))}>Marcar o recital</BotaoAcao>
  </Bloco71>;
}
/** A pauta: cada nota é um aluno, na altura da peça escolhida. */
function Pauta({ alturas, nomes }: { alturas: number[]; nomes: string[] }) {
  return <svg className="ofi71" viewBox="0 0 360 120" role="img" aria-label={nomes.map((n, i) => `${n}: ${ALTURA71[alturas[i]].toLowerCase()}`).join('; ')} style={{ color: '#2b2413' }}>
    <rect width="360" height="120" rx="4" fill="#fffbe9" />{[24, 38, 52, 66, 80].map(y => <path key={y} d={`M10 ${y}h340`} stroke="#2b2413" strokeWidth="1.2" />)}
    {nomes.map((n, i) => { const x = 90 + i * 100, y = 80 - alturas[i] * 24; return <g key={n + i} fill="#2b2413"><ellipse cx={x} cy={y} rx="9" ry="6.500" transform={`rotate(-20 ${x} ${y})`} /><path d={`M${x + 8} ${y - 2}v-36`} stroke="#2b2413" strokeWidth="2.200" /><text x={x} y="110" textAnchor="middle">{n}</text></g>; })}
  </svg>;
}
