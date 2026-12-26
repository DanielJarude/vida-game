/** VIDA 71 · a tela do circo: a rota, o terreno, os dias antes da estreia, o número e a trupe. */
import type { ReactNode } from 'react';
import { anoDe } from '../../motor/tempo';
import { idade } from '../../motor/nucleo';
import { municipio } from '../../motor/dados/lugares';
import { portaCirco71 } from '../../motor/sistemas/portas71';
import {
  casosCirco71, chanceDeAcabar71, chanceDeVerem71, circoDe71, dispCirco71, engessado71, exige71, FIGURAS71, GESTOS71, idadeTrupe71, maisLonge71, noCaixa71, NOME_TRUPE71, ORDEM71, podeArtista71, praca71, PRECO_DO_CIRCO71, riscoFigura71, segredoDe71, terrenoCirco71, dizerC71,
  type Circo71 as EstadoCi, type OpCirco71, type PracaNaRota71, type Trupe71
} from '../../motor/v71/circo71';
import { PRACAS71 } from '../../motor/v71/dados/pracas71';
import { cap70, preco70 } from '../../motor/v70/efeitos70';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Diario70, Medida70, Passos70 } from '../v70/pecasLar70';
import '../v70/casos70.css';
import { acao71, Bloco71, RostoG71, useTopo71, type Extras71, type P71 } from './pecasPalco71';
import { Caixa71, Lona71, Trapezio71, type Paisagem71 } from './LonaPalco71';

type SemO<T> = T extends OpCirco71 ? Omit<T, 'o'> : never;
const op = (x: SemO<OpCirco71>) => ({ o: 'circo71', ...x } as OpCirco71);
const A = (x: SemO<OpCirco71>) => acao71(op(x));
const vezes = (n: number, um: string, mais: string) => `${n} ${n === 1 ? um : mais}`;
type T = P71 & { h: EstadoCi };
const paisagem = (p?: PracaNaRota71): Paisagem71 => { if (!p) return 'campo'; const m = municipio(p.mun); return p.id === 'neve' || p.id === 'ladeira' ? 'serra' : m.litoral ? 'mar' : m.perfil === 'metropole' || m.perfil === 'metropolitana' ? 'cidade' : 'campo'; };
/** Um botão com o efeito embaixo; quando não dá, o motivo toma o lugar do efeito. */
function Escolha({ vida, agir, o, r, ef }: P71 & { o: SemO<OpCirco71>; r: string; ef: string }) {
  return <BotaoAcao vida={vida} agir={agir} acao={A(o)}><b>{r}</b><small>{ef}</small></BotaoAcao>;
}

export function Circo71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const h = circoDe71(vida);
  if (!portaCirco71(vida)) return null;
  if (!h) return <section className="palco71" aria-label="O circo"><Bloco71 t="O circo está na cidade">
    <p>A lona subiu no terreno baldio de {municipio(vida.moradia.municipioId).nome}. Na segunda-feira ela desce, e quem quiser pode ir junto.</p>
    <p className="nota">A temporada é na estrada; nas chuvas, você volta para casa.{vida.trabalho.atual ? ' Você deixa o trabalho de agora.' : ''}</p>
    <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'entrar' })}>Pedir para ir com o circo</BotaoAcao></Bloco71></section>;
  if (h.fase === 'show') return <div className="palco71"><Numero vida={vida} agir={agir} h={h} /></div>;
  return <div className="palco71"><Partes67 chave="circo71" rotulo="Partes da vida no circo" padrao="estrada" nivel={3} partes={[
    { id: 'estrada' as const, rotulo: 'A estrada', oque: 'As praças do ano', conta: Math.max(0, h.rota.length - h.vez), ver: () => <Estrada vida={vida} agir={agir} h={h} /> },
    { id: 'trupe' as const, rotulo: 'A trupe', oque: 'Quem viaja com você', ver: () => <Trupe vida={vida} h={h} /> },
    { id: 'carreira' as const, rotulo: 'Carreira', oque: 'O seu lugar no circo', ver: () => <Carreira vida={vida} agir={agir} h={h} /> },
    ...extras
  ]} /></div>;
}

function Estrada({ vida, agir, h }: T) {
  const p = praca71(h), nome = h.praca ? municipio(h.praca.mun).nome : undefined, ter = h.fase === 'terreno' ? terrenoCirco71(vida, h) : undefined, topo = useTopo71<HTMLDivElement>(`${h.fase}${h.n}`), D = (x: string) => dizerC71(vida, h, x);
  const lona = <Lona71 h={h} pais={paisagem(h.praca)} nome={nome} trem={anoDe(vida.t) < 1945} />;
  return <div ref={topo}>
    <p className="saldo70"><span>{nome ?? (h.fase === 'chuvas' ? 'Tempo de chuva' : 'Na estrada')}</span><b>Caixa do circo: {noCaixa71(vida, h.caixa)}</b></p>
    {h.ano && h.fase === 'rota' && h.vez === 0 && <p className="aviso70">{h.ano}</p>}
    {h.fase === 'rota' && <div className="duas71">{lona}<div>{h.dito && <p className="nota">{h.dito}</p>}{h.anterior === false && <p className="aviso70">A notícia da última praça chegou antes de vocês. Vai vir menos gente.</p>}
      <Bloco71 t={h.vez === 0 ? 'Para onde vai o circo?' : 'A última praça antes das chuvas'}><div className="opcoes68">{h.rota[h.vez].map((x, k) => { const q = PRACAS71.find(y => y.id === x.id)!; return <Escolha key={x.mun} vida={vida} agir={agir} o={{ acao: 'ir', op: k }} r={municipio(x.mun).nome} ef={`${D(q.sobre)}. ${q.aluguel ? `Terreno: ${noCaixa71(vida, q.aluguel)}` : 'Terreno cedido'}`} />; })}</div></Bloco71></div></div>}
    {ter && <div className="duas71">{lona}<Bloco71 t={ter.t}><p>{ter.x}</p><div className="opcoes68">{ter.ops.map(o => <Escolha key={o.op} vida={vida} agir={agir} o={{ acao: 'terreno', op: o.op }} r={o.r} ef={o.ef} />)}</div></Bloco71></div>}
    {h.fase === 'dias' && p && <Dias vida={vida} agir={agir} h={h} lona={lona} />}
    {h.fase === 'depois' && h.ultimo && <Depois vida={vida} agir={agir} h={h} lona={lona} />}
    {h.fase === 'chuvas' && <>{lona}<p className="nota">{h.ano && !h.rota.length ? h.ano : 'O circo parou num sítio até passar a chuva, e você está em casa. No ano que vem tem estrada de novo.'}</p></>}
  </div>;
}
function Dias({ vida, agir, h, lona }: T & { lona: ReactNode }) {
  const casos = casosCirco71(vida, h), longe = maisLonge71(h), risco = engessado71(vida, h) || h.semTrapezio;
  return <div className="duas71"><div>{lona}{h.dito && <p className="nota" role="status">{h.dito}</p>}
    <div className="tres71">{(['t', 'p', 'm'] as const).map(q => <div key={q}><RostoG71 vida={vida} g={h.g[q]} chave={`circo-${q}-${h.t0[q]}`} t={44} desde={h.t0[q]} /><b>{h.g[q].nome}</b><Medida70 valor={h.c[q]} rotulo={`Quanto ${h.g[q].nome} está com você`} /></div>)}</div></div>
    <div><Decisoes68 vida={vida} agir={agir} titulo="No acampamento" itens={casos.map(c => ({ id: `${c.id}-${h.n}`, titulo: c.t, sobre: c.sobre, corpo: <p>{c.x}</p>, ...(c.feito ? { feito: c.feito } : {}), opcoes: c.ops.map(o => ({ id: String(o.op), rotulo: o.r, efeito: o.ef, acao: A({ acao: 'caso', id: c.id, op: o.op }) })) }))} />
      <Bloco71 t={h.dias > 0 ? `Antes da estreia: ${vezes(h.dias, 'dia', 'dias')}` : `É hoje: casa ${h.gente > 80 ? 'lotada' : h.gente > 55 ? 'boa' : 'pela metade'}`}>
        {h.dias > 0 ? <div className="opcoes68">
          {!risco && <Escolha vida={vida} agir={agir} o={{ acao: 'treinarT' }} r={`Treinar no trapézio com ${h.g.t.nome}`} ef="Menos risco de cair" />}<Escolha vida={vida} agir={agir} o={{ acao: 'treinarM' }} r={`Ensaiar a caixa com ${h.g.m.nome}`} ef="Um gesto a mais para distrair a plateia" />
          <Escolha vida={vida} agir={agir} o={{ acao: 'costurar' }} r="Costurar a lona" ef="Ela aguenta mais praças" /><Escolha vida={vida} agir={agir} o={{ acao: 'desfilar' }} r="Desfilar pela cidade" ef="Mais gente na estreia" />
          {!h.jantou && <Escolha vida={vida} agir={agir} o={{ acao: 'jantar' }} r={`Jantar com ${h.g[longe].nome}`} ef="É quem anda mais longe de você" />}</div>
          : <div className="opcoes68">{!risco && <><Escolha vida={vida} agir={agir} o={{ acao: 'numero', qual: 'rede' }} r="Subir no trapézio, com rede" ef="Cair custa aplauso" />
            <Escolha vida={vida} agir={agir} o={{ acao: 'numero', qual: 'semrede' }} r="Subir no trapézio, sem rede" ef={`O aplauso vale metade a mais. Cair machuca de verdade e, em ${Math.round(chanceDeAcabar71(vida) * 100)}% das quedas, acaba com o trapézio para sempre`} /></>}
            <Escolha vida={vida} agir={agir} o={{ acao: 'numero', qual: 'caixa' }} r="Fazer a caixa da pomba" ef={`${h.g.m.nome} empresta a cartola a você`} /></div>}
        {risco && <p className="nota">{h.semTrapezio ? 'O trapézio acabou para você. A cartola, não.' : 'O seu corpo ainda está se refazendo da queda. Este ano, só a caixa.'}</p>}
      </Bloco71></div></div>;
}

const Balanco = ({ n }: { n: number }) => <span className="bals71" role="img" aria-label={`Balanço ${n} de 3`}>{[1, 2, 3].map(k => <i key={k} className={k <= n ? 'on' : ''} />)}</span>;
function Numero({ vida, agir, h }: T) {
  const t = h.trap, m = h.mag, ex = exige71(h), D = (x: string) => dizerC71(vida, h, x), topo = useTopo71<HTMLDivElement>('n');
  const contar = <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'contar' })} variante="principal">Contar a bilheteria</BotaoAcao>;
  if (t) return <div ref={topo}><p className="saldo70"><span>{t.rede ? 'Com rede' : 'Sem rede'}</span><b>{t.apl >= ex ? 'A plateia está de pé' : t.apl > ex * 0.5 ? 'A plateia prende o ar' : 'A plateia espera'}</b></p>
    <div className="duas71 gruda71"><Trapezio71 t={t} /><div><p className="fala70" role="status">{h.dito}</p>{t.fim ? <><p>{t.fim === 'pouso' ? (t.apl >= ex ? 'Aplauso de pé, do primeiro ao último banco.' : 'Aplaudiram. Queriam mais um pouco.') : t.rede ? 'Você levantou na rede e agradeceu. Aplaudiram com alívio.' : `${h.g.p.nome} entrou correndo e fez a plateia rir até levarem você ao médico.`}</p>{contar}</> : <>
      <div className="medidas71"><span>Força nas mãos</span><Medida70 valor={t.pulso} rotulo="Força nas mãos" /><span>Aplauso</span><Medida70 valor={Math.min(100, (t.apl / ex) * 100)} rotulo="Aplauso" /><span>Balanço</span><Balanco n={t.bal} /></div>
      <div className="opcoes68">{FIGURAS71.filter(f => f.id !== 'vendas' || h.treT >= 2).map(f => <Escolha key={f.id} vida={vida} agir={agir} o={{ acao: 'voar', id: f.id }} r={D(f.r)} ef={f.risco ? `Chance de errar: ${riscoFigura71(vida, h, f, t)}%${t.seq.includes(f.id) ? '. Já viram essa' : ''}` : 'Sobe mais alto; cansa um pouco'} />)}
        <Escolha vida={vida} agir={agir} o={{ acao: 'descer' }} r="Descer e agradecer" ef="Guarda o aplauso que já tem" /></div></>}</div></div></div>;
  if (!m) return null;
  const z = segredoDe71(m), n = m.olhos[z.p], onde = z.p === 'esq' ? 'a sua mão esquerda' : `a ${z.p === 'caixa' ? 'caixa' : 'cortina'}`;
  return <div ref={topo}><Passos70 passos={ORDEM71[m.n].map(k => ['A pomba', 'O fundo', h.g.t.nome, 'A troca'][k])} atual={m.fim ? 4 : m.passo} />
    <div className="duas71 gruda71"><Caixa71 m={m} nomes={{ t: h.g.t.nome, p: h.g.p.nome }} atravessou={ORDEM71[m.n].slice(0, m.passo).includes(2)} /><div><p className="fala70" role="status">{h.dito}</p>{m.fim ? <><p>{m.fim === 'bom' ? 'Silêncio de dois segundos. Depois, a lona tremeu. Pediram para ver a caixa e não acharam nada.' : m.fim === 'medio' ? 'Aplaudiram bem. Uma pessoa aplaudiu com o olho apertado.' : h.c.p >= 60 ? `${h.g.p.nome} entrou, abriu a caixa pelo fundo e tirou de lá um sanduíche. Riram, por pena de você.` : `${h.g.t.nome} saiu da cortina e acenou, por falta de ideia melhor.`}</p>{contar}</> : <>
      <Bloco71 t={`O segredo agora: ${D(z.t)}`}><p>{n === 0 ? `Ninguém olha para ${onde}.` : `${vezes(n, 'pessoa', 'pessoas')} de 12 ${n === 1 ? 'olha' : 'olham'} para ${onde}.`}</p><div className="lh71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'segredo' })} variante="principal">{n <= 2 ? 'Fazer agora' : n <= 4 ? 'Arriscar agora' : 'Fazer na cara deles'}</BotaoAcao><small>Chance de verem: {chanceDeVerem71(h, n)}%{m.sus ? '. Mais uma e acaba' : ''}</small></div></Bloco71>
      <Bloco71 t={m.resta ? `Levar os olhos para outro lugar: ${vezes(m.resta, 'gesto', 'gestos')}` : 'A plateia quer ver o truque'}>{m.resta > 0 && <div className="opcoes68">{GESTOS71.map(g => <Escolha key={g.id} vida={vida} agir={agir} o={{ acao: 'gesto', id: g.id }} r={D(g.r)} ef={D(g.ef) + (m.usos[g.id] ? '. Já não puxa tanto' : '')} />)}</div>}</Bloco71></>}</div></div></div>;
}
function Depois({ vida, agir, h, lona }: T & { lona: ReactNode }) {
  const u = h.ultimo!, total = u.conta.reduce((a, x) => a + x[1], 0);
  return <><div className="duas71">{lona}<Bloco71 t={u.ok ? 'Aplauso de pé' : u.caiu ? 'Uma queda' : u.visto ? 'Descobriram o truque' : 'Aplauso educado'}><table className="conta70"><tbody>{u.conta.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{noCaixa71(vida, b)}</td></tr>)}<tr><th scope="row">{total < 0 ? 'Faltou no caixa' : 'Sobrou no caixa'}</th><td>{noCaixa71(vida, Math.abs(total))}</td></tr></tbody></table></Bloco71></div>
    {u.parte > 0 && <p>A sua parte da bilheteria: {dinheiroCheio(preco70(vida, u.parte))}.</p>}
    {u.caiu && u.semRede && <p className="aviso70">{u.fimDoTrapezio ? `O médico foi claro: lá em cima, nunca mais. ${h.g.m.nome} já separou uma cartola do seu tamanho.` : 'Você sai do trapézio até o ano que vem. O cuidado com a lesão está em Saúde.'}</p>}
    <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'seguir' })} variante="principal">{h.vez + 1 < h.rota.length ? 'Pegar a estrada' : 'Guardar o circo para as chuvas'}</BotaoAcao></>;
}
const SOBRE: Record<Trupe71, [string, string]> = { t: ['Segura você pelos pulsos', 'Olha os cartazes dos circos grandes'], p: ['Cai todas as noites, por escolha', 'Anda tomando café longe dos outros'], m: ['Já deixa você mexer na caixa', 'Tranca a caixa quando você chega'] };
function Trupe({ vida, h }: Omit<T, 'agir'>) {
  return <><Bloco71 t={`Circo ${h.nome}`}><ul className="linhas70">{(['t', 'p', 'm'] as const).map(q => <li key={q} className="linha70"><div className="linha70__a"><RostoG71 vida={vida} g={h.g[q]} chave={`circo-${q}-${h.t0[q]}`} t={56} desde={h.t0[q]} /><span className="linha70__t"><b>{h.g[q].nome} {h.g[q].sobrenome}, {idadeTrupe71(vida, h, q)} anos</b><small>{cap70(NOME_TRUPE71[q][h.g[q].genero === 'feminino' ? 1 : 0])}. {SOBRE[q][h.c[q] >= 45 ? 0 : 1]}.</small><Medida70 valor={h.c[q]} rotulo={`Quanto ${h.g[q].nome} está com você`} /></span></div></li>)}
    {vida.trabalho.atual?.ocupacaoId !== 'circo_dono' && <li className="linha70"><div className="linha70__a"><RostoG71 vida={vida} g={h.g.d} chave={`circo-d-${h.t0.d}`} t={56} desde={h.t0.d} /><span className="linha70__t"><b>{h.g.d.nome} {h.g.d.sobrenome}, {idadeTrupe71(vida, h, 'd')} anos</b><small>{h.g.d.genero === 'feminino' ? 'Dona' : 'Dono'} da lona, dos caminhões e da dívida.</small></span></div></li>}</ul></Bloco71>
    <div className="medidas71"><span>A lona</span><Medida70 valor={h.lona} rotulo="A lona" /></div><p className="nota">{h.lona > 65 ? 'A lona está inteira.' : h.lona > 40 ? 'A lona está remendada.' : 'A lona está por um fio: pode rasgar no meio da noite.'}</p></>;
}
function Carreira({ vida, agir, h }: T) {
  const o = vida.trabalho.atual!.ocupacaoId, k = o === 'circo_dono' ? 2 : o === 'circo_artista' ? 1 : 0, boas = h.feitos.filter(f => f.ok).length;
  return <><Passos70 passos={['Aprendiz', 'O nome no cartaz', 'A própria lona']} atual={k} />
    <p>{h.feitos.length ? `${vezes(h.feitos.length, 'praça', 'praças')} na estrada, ${vezes(boas, 'aplauso', 'aplausos')} de pé.` : 'Você ainda não estreou.'}{h.semTrapezio ? ` O trapézio acabou em ${anoDe(h.semTrapezio)}.` : ''}</p>
    {k === 0 && !podeArtista71(vida, h) && <p className="nota">Para entrar no cartaz: um ano de estrada e dois aplausos de pé.</p>}{k === 1 && dispCirco71(vida, op({ acao: 'dono' })).grau !== 'permitido' && <p className="nota">Para comprar a lona: cinco aplausos de pé, uma trupe do seu lado e o dinheiro.</p>}
    <Diario70 titulo="As últimas praças" itens={[...h.feitos].reverse().slice(0, 6).map(f => ({ t: f.t, texto: `${municipio(f.mun).nome}: ${f.ok ? 'aplauso de pé' : f.caiu ? 'uma queda' : 'aplauso educado'}, ${f.num === 'mag' ? 'com a caixa' : 'no trapézio'}.` }))} />
    <ListaDeAcoes68 vida={vida} agir={agir} itens={[
      ...(k === 0 && podeArtista71(vida, h) ? [{ id: 'artista', rotulo: 'Pedir o seu nome no cartaz', sobre: 'Artista de circo ganha mais do que aprendiz', acao: A({ acao: 'artista' }) }] : []),
      ...(k === 1 ? [{ id: 'dono', rotulo: `Comprar o circo de ${h.g.d.nome}`, sobre: `Custa ${dinheiroCheio(preco70(vida, PRECO_DO_CIRCO71))}. O que sobrar no caixa, no fim do ano, é seu; se faltar, o circo fecha`, acao: A({ acao: 'dono' }) }] : []),
      { id: 'sair', rotulo: 'Deixar o circo', sobre: `Você volta para casa e fica sem trabalho${idade(vida) >= 50 ? ', com muita história' : ''}`, acao: A({ acao: 'sair' }) }]} /></>;
}
