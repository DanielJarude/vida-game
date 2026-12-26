/** VIDA 71 · a tela: um antigo para restaurar (achar, desmontar, consertar, pintar, ligar, mostrar). */
import { useEffect, useRef, useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Veiculo, Vida } from '../../motor/tipos';
import type { Ops70 } from '../../motor/v70/ops70';
import { modeloVeiculo, nomeDaVersao, versaoVeiculo } from '../../motor/dados/bens';
import { flex, listaNatural } from '../../motor/texto';
import { anoDe } from '../../motor/tempo';
import { valorDeVenda } from '../../motor/sistemas/veiculos';
import { ajudantes71, carroDaObra71, CORES71, ctxDaObra71, escondido71, esperaDaPeca71, falarMeses71 as meses, idas71, injetado71, meio71, NOME_PARTE71, nomeDoEncontro71, paradosNaTela71, partesDe71, pista71, precoPeca71, precoPintura71, prometidos71, type Nota71, type Obra71, type OpRestauro71, type P71 } from '../../motor/v71/restauro71';
import { BotaoAcao, Secao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { acao70, Passos70, Rosto70 } from '../v70/pecasLar70';
import { Cena71, type Vista71 } from './CenaRestauro71';
import { Bloco71, Fichas71, Opcoes71, useFoco71, useNoLugar71 } from './pecas71';
import '../v70/casos70.css';
import './posses71.css';

type P = { vida: Vida; agir: (a: Acao) => boolean };
const A = (op: Omit<OpRestauro71, 'o'> & Record<string, unknown>): Acao => acao70({ o: 'restauro71', ...op } as unknown as Ops70);
const palavra = (q: number) => (q >= 88 ? 'Impecável' : q >= 74 ? 'Muito bem feito' : q >= 64 ? 'Bem feito' : 'Feito em casa, dá para notar');
const palavraEst = (n: number) => (n < 20 ? 'Perdido' : n < 38 ? 'Muito ruim' : n < 50 ? 'Ruim' : 'Dá para salvar');
const min = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);
const OLHAR: Record<P71, [string, string]> = { lataria: ['Passar um ímã na lataria', 'Bater no tanque e ouvir'], motor: ['Tentar girar o motor', 'Descer o pedal com a mão'], eletrica: ['Seguir os fios', 'Seguir os fios até o farol'], interior: ['Abrir a porta', ''] };
const TIRAR: Record<P71, [string, string]> = { lataria: ['Tirar portas e para-choques', 'Tirar tanque e para-lamas'], motor: ['Içar o motor', 'Soltar o motor do quadro'], eletrica: ['Puxar a fiação', 'Puxar a fiação'], interior: ['Tirar os bancos', ''] };
const FASES = ['Achar', 'Desmontar', 'Consertar', 'Pintar', 'Ligar', 'Mostrar'];
const N_FASE: Record<Obra71['fase'], number> = { desmonte: 1, obra: 2, pintura: 3, partida: 4, encontro: 5, premio: 5 };

export function Restauro71({ vida, agir }: P) {
  const s = vida.restauro71, o = s?.obra, b = carroDaObra71(vida), foco = useFoco71();
  const { agirAqui, texto } = useNoLugar71(agir);
  const achados = paradosNaTela71(vida);
  const seus = o ? [] : vida.financas.bens.filter((x): x is Veiculo => x.tipo === 'veiculo' && modeloVeiculo(x.modeloId).segmento === 'classico' && x.estado < 60 && !!x.versaoId);
  const prontos = vida.financas.bens.filter((x): x is Veiculo => x.tipo === 'veiculo' && !!x.restauro71?.nota);
  return (
    <Secao titulo="Um antigo para restaurar" recolhivel aberta={!!o || achados.length > 0}>
      <div className="rest71" {...foco}>
        {o && b ? (b.local ? <Longe vida={vida} agir={agir} b={b} /> : <Obra vida={vida} agir={agirAqui} o={o} b={b} fala={texto} />) : achados.length > 0 ? <Achar vida={vida} agir={agirAqui} fala={texto} /> : <>
          {texto && <p className="fala70" role="status">{texto}</p>}
          <p>{s?.feitos.length ? 'A bancada está limpa, e isso incomoda um pouco.' : 'Carros e motos parados há décadas, em galpões, subsolos e garagens de gente conhecida. Você desmonta, conserta com quem quiser ajudar e leva para passear.'}</p>
          {s?.achados?.t === vida.t ? <p className="nota">Neste ano ninguém sabe de mais nenhum.</p> : <BotaoAcao vida={vida} agir={agirAqui} acao={A({ acao: 'procurar' })}>Perguntar por aí</BotaoAcao>}
        </>}
        {seus.map(x => <div key={x.id} className="linha70"><span className="linha70__t"><b>{nomeDaVersao(versaoVeiculo(x.versaoId)!)}, {x.anoFabricacao ?? 'ano incerto'}</b><small>É seu e está precisando.</small></span><BotaoAcao vida={vida} agir={agirAqui} acao={A({ acao: 'abrir', bem: x.id })}>Desmontar e restaurar</BotaoAcao></div>)}
        {!o && (prontos.length > 0 || !!s?.feitos.length) && <details className="detalhes"><summary>O que você já restaurou ({s?.feitos.length ?? 0})</summary><ul>{[...(s?.feitos ?? [])].reverse().map((f, k) => <li key={k}><b>{f.nome}{f.ano ? `, ${f.ano}` : ''}</b>: {f.fim === 'desistiu' ? 'ficou pelo caminho' : f.lugar && f.lugar < 4 ? `${f.lugar}º lugar, ${f.total} pontos` : `${f.total} pontos`}{f.fim === 'vendeu' ? ', vendido' : ''} ({anoDe(f.t)}).{f.quem.length > 0 && ` Ajudou: ${listaNatural(f.quem.map(id => vida.pessoas[id]?.nome).filter((n): n is string => !!n))}.`}{(() => { const p = prontos.find(y => y.restauro71!.ano === anoDe(f.t))?.restauro71?.para; return p && vida.pessoas[p] ? ` Prometido a ${vida.pessoas[p].nome}.` : ''; })()}</li>)}</ul></details>}
      </div>
    </Secao>
  );
}
const Longe = ({ vida, agir, b }: P & { b: Veiculo }) => <><p>{nomeDaVersao(versaoVeiculo(b.versaoId)!)} ficou na outra cidade, em caixas. A obra continua quando chegar.</p><BotaoAcao vida={vida} agir={agir} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'trazer' } as Acao}>Trazer para cá</BotaoAcao></>;

/* ------------------------------------------------------------------ achar */
function Achar({ vida, agir, fala }: P & { fala?: string }) {
  const lista = paradosNaTela71(vida), [k, setK] = useState(0), x = lista[Math.min(k, lista.length - 1)], partes = partesDe71(x.moto), resta = x.olhadas - x.visto.length;
  const vista: Vista71 = { versaoId: x.versao, semente: `${x.origem}${x.ano}`, cor: CORES71[x.cor][1], pintado: false, partes: Object.fromEntries(partes.map(p => [p, { est: x.est[p]! }])) };
  return <>
    <Passos70 passos={FASES} atual={0} />
    {lista.length > 1 && <div className="tres71" role="group" aria-label="O que apareceu">{lista.map((y, i) => <button key={y.origem} type="button" className="cartao71" aria-pressed={i === lista.indexOf(x)} onClick={() => setK(i)}><b>{y.nome}, {y.ano}</b><small>{y.titulo}</small></button>)}</div>}
    <Cena71 x={vista} lugar={x.onde} rotulo={`${x.nome} ${x.ano}, no lugar onde ficou parado`} />
    <Bloco71 titulo={x.titulo} lado={<b className="valor71">{dinheiroCheio(x.preco)}</b>}>
      <div className="historia71">{x.pessoa && <Rosto70 vida={vida} p={x.pessoa} t={56} />}<p>{x.historia}</p></div>
      <h4>{resta > 0 ? `Dá para olhar mais ${resta === 1 ? 'uma coisa' : `${resta} coisas`}` : 'Hora de decidir'}</h4>
      {resta > 0 && <div className="grupo-acoes grupo-acoes--linha">{partes.filter(p => !x.visto.includes(p)).map(p => <BotaoAcao key={p} vida={vida} agir={agir} acao={A({ acao: 'olhar', k: lista.indexOf(x), parte: p })}>{OLHAR[p][x.moto ? 1 : 0]}</BotaoAcao>)}</div>}
      {x.visto.length > 0 && <ul className="pistas71" aria-live="polite">{x.visto.map(p => <li key={p}><b>{NOME_PARTE71(p, x.moto)}:</b> {x.pista[p]}</li>)}</ul>}
      {fala?.includes('preço baixou') && <p className="nota">Com isso, o preço baixou um pouco.</p>}
      <Opcoes71 vida={vida} agir={agir} ops={[{ id: 'levar', r: `Levar por ${dinheiroCheio(x.preco)}`, ef: 'Vai de guincho até você, do jeito que está. As peças são outra conta', acao: A({ acao: 'comprar', k: lista.indexOf(x) }) }]} />
    </Bloco71>
  </>;
}

/* ------------------------------------------------------------------ a obra */
function vistaDaObra(b: Veiculo, o: Obra71, cor?: number, dois?: boolean): Vista71 {
  const c = o.cor ?? cor;
  return { versaoId: b.versaoId!, semente: b.id, cor: c !== undefined ? CORES71[c][1] : b.cor ?? CORES71[o.orig][1], dois: o.dois ?? dois, pintado: c !== undefined, partes: Object.fromEntries(Object.entries(o.partes).map(([k, p]) => [k, { est: p!.est, fora: p!.fora, pronto: p!.q !== undefined, orig: p!.peca === 'orig' }])) };
}
function Obra({ vida, agir, o, b, fala }: P & { o: Obra71; b: Veiculo; fala?: string }) {
  const c = ctxDaObra71(vida), moto = c.moto, partes = partesDe71(moto), ver = versaoVeiculo(b.versaoId)!, nome = `${nomeDaVersao(ver)}, ${b.anoFabricacao ?? ''}`.replace(/, $/, '');
  const m = meio71(vida), topo = useRef<HTMLDivElement>(null), fase = useRef(o.fase), [cor, setCor] = useState(o.orig), [dois, setDois] = useState(false);
  useEffect(() => { if (fase.current !== o.fase) { fase.current = o.fase; topo.current?.scrollIntoView?.({ block: 'start' }); } }, [o.fase]);
  const resta = Math.max(0, o.limite - o.m), cheio = resta === 0 && !['partida', 'encontro', 'premio', 'desmonte'].includes(o.fase);
  const corpo = m ? <Bloco71 titulo={m.titulo}><div className="historia71">{m.pessoa && <Rosto70 vida={vida} p={m.pessoa} t={56} />}<p>{m.texto}</p></div><Opcoes71 vida={vida} agir={agir} ops={m.ops.map(x => ({ id: x.id, r: x.custoReal > 0 ? `${x.r}, ${dinheiroCheio(x.custoReal)}` : x.r, ef: x.efeito, acao: A({ acao: 'meio', op: x.id }) }))} /></Bloco71>
    : o.fase === 'desmonte' ? <Desmonte vida={vida} agir={agir} o={o} moto={moto} />
      : o.fase === 'obra' ? <Conserto vida={vida} agir={agir} o={o} moto={moto} partes={partes} cheio={cheio} />
        : o.fase === 'pintura' ? cheio ? null : <Pintura vida={vida} agir={agir} o={o} moto={moto} cor={cor} setCor={setCor} dois={dois} setDois={setDois} />
          : o.fase === 'partida' ? <Partida vida={vida} agir={agir} o={o} moto={moto} />
            : o.fase === 'encontro' ? <Encontro vida={vida} agir={agir} o={o} /> : <Premio vida={vida} agir={agir} o={o} b={b} art={c.art} />;
  const lugar = o.fase === 'partida' || o.fase === 'encontro' ? 'saida' : o.fase === 'premio' ? 'encontro' : 'trabalho';
  const feitas = partes.filter(k => o.partes[k]!.q !== undefined).map(k => NOME_PARTE71(k, moto).toLowerCase());
  return <div ref={topo} className="topo71">
    <p className="saldo70 saldo71"><span><b>{nome}</b><small>{['partida', 'encontro', 'premio'].includes(o.fase) ? 'Montagem terminada' : resta > 0 ? `Ainda cabem ${meses(resta)} de obra neste ano` : 'Os meses deste ano acabaram'}</small></span><span className="dir71"><small>Gasto até aqui</small><b>{dinheiroCheio(o.gasto)}</b></span></p>
    <Passos70 passos={FASES} atual={N_FASE[o.fase]} />
    <Cena71 x={vistaDaObra(b, o, o.fase === 'pintura' ? cor : undefined, dois)} lugar={lugar} ligado={!!o.ligou} fumaca={o.fase === 'partida' && !o.ligou && !!o.som?.includes('fumaça')} fita={o.lugar} rival={o.rival} etiquetas={o.pressa === false && !!o.partes.motor!.fora && o.fase !== 'pintura'}
      rotulo={`${nome}: ${o.pintura !== undefined ? `pintad${c.art} e montad${c.art}` : partes.some(k => o.partes[k]!.fora) ? `em pedaços${feitas.length ? `, já com ${listaNatural(feitas)}` : ''}` : `parad${c.art} há anos`}`} />
    {fala && !['partida', 'desmonte'].includes(o.fase) && !m && <p className="fala71" role="status">{fala}</p>}
    {cheio && !m && <p className="aviso70">Os doze meses deste ano já foram para a obra. {o.fase === 'obra' ? 'Dá para escolher as peças; o trabalho continua' : 'Ela continua'} no ano que vem.</p>}
    {corpo}
    {o.log.length > 0 && <section className="diario70"><h3>O caderno da obra</h3><ul>{o.log.slice(fala && fala === o.log[0]?.x ? 1 : 0, 6).map((x, k) => <li key={k}><span>{x.m === 0 ? 'Chegada' : `${x.m}º mês`}</span> {x.x}</li>)}</ul></section>}
    {o.fase !== 'premio' && <details className="detalhes"><summary>Desistir da obra</summary><p className="nota">Você vende tudo em caixas, por perto de {dinheiroCheio(b.valor)}, e a história acaba aqui.</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'desistir' })}>Vender em caixas</BotaoAcao></details>}
  </div>;
}

function Desmonte({ vida, agir, o, moto }: P & { o: Obra71; moto: boolean }) {
  const partes = partesDe71(moto), fora = partes.filter(k => o.partes[k]!.fora), e = escondido71(vida);
  if (o.pressa === undefined) return <Bloco71 titulo="Como vai ser o desmonte?"><Opcoes71 vida={vida} agir={agir} ops={[{ id: 'calma', r: 'Etiquetar cada parafuso', ef: '1 mês. Nada se perde na hora de montar', acao: A({ acao: 'jeito', pressa: false }) }, { id: 'pressa', r: 'Tirar tudo num fim de semana', ef: 'Agora mesmo. As duas primeiras montagens demoram um mês a mais', acao: A({ acao: 'jeito', pressa: true }) }]} /></Bloco71>;
  const esc = e && !e.feito ? <Bloco71 titulo="O que estava escondido"><p>{e.texto}</p><Opcoes71 vida={vida} agir={agir} ops={e.ops.map(x => ({ id: x.id, r: x.r, ef: x.ef, acao: A({ acao: 'achado', op: x.id }) }))} /></Bloco71> : null;
  if (esc) return esc;
  return <Bloco71 titulo={fora.length === partes.length ? 'Tudo no chão' : 'Tirar parte por parte'} lado={`${fora.length} de ${partes.length}`}>
    <div className="grade71">{partes.map(k => o.partes[k]!.fora ? <div key={k} className="fora71"><b>{NOME_PARTE71(k, moto)}: {palavraEst(o.partes[k]!.est).toLowerCase()}</b><small>{pista71(o.origem, k, o.partes[k]!.est, moto)}</small></div> : <Opcoes71 key={k} vida={vida} agir={agir} ops={[{ id: k, r: TIRAR[k][moto ? 1 : 0], ef: o.partes[k]!.visto ? 'Você já tinha olhado' : 'Só tirando para saber', acao: A({ acao: 'tirar', parte: k }) }]} />)}</div>
    {fora.length === partes.length && <><p>Na plaqueta de fábrica, a cor original: <b>{CORES71[o.orig][0]}</b>.</p><BotaoAcao vida={vida} agir={agir} variante="principal" acao={A({ acao: 'contas' })}>Fazer as contas do conserto</BotaoAcao></>}
  </Bloco71>;
}

function Conserto({ vida, agir, o, moto, partes, cheio }: P & { o: Obra71; moto: boolean; partes: P71[]; cheio: boolean }) {
  const abertas = partes.filter(k => o.partes[k]!.q === undefined), [sel, setSel] = useState<P71>(abertas[0] ?? partes[0]);
  const k = o.partes[sel]!.q !== undefined && abertas.length ? abertas[0] : sel, p = o.partes[k]!;
  const titulo = NOME_PARTE71(k, moto);
  return <Bloco71 titulo="O que falta consertar" lado={`${partes.length - abertas.length} de ${partes.length}`}>
    <div className={`quatro71${moto ? ' quatro71--tres' : ''}`} role="group" aria-label="As partes">{partes.map(z => { const w = o.partes[z]!; return <button key={z} type="button" className="cartao71" aria-pressed={k === z} disabled={w.q !== undefined} onClick={() => setSel(z)}><b>{NOME_PARTE71(z, moto)}</b><small>{w.q !== undefined ? palavra(w.q) : w.peca ? ((w.chega ?? 0) > o.m ? `Peça chega em ${meses(w.chega! - o.m)}` : 'Peça na bancada') : palavraEst(w.est)}</small><meter min={0} max={100} low={40} high={70} optimum={100} value={w.q ?? w.est} aria-label={`${NOME_PARTE71(z, moto)}: ${w.q ?? w.est} de 100`} /></button>; })}</div>
    {!p.peca ? <><h4>{titulo}: que peça usar?</h4>
      <Opcoes71 vida={vida} agir={agir} ops={[{ id: 'orig', r: `Original de época, ${dinheiroCheio(precoPeca71(vida, k, 'orig'))}`, ef: `Demora ${meses(esperaDaPeca71(k))} para chegar. Vale mais e os jurados reconhecem`, acao: A({ acao: 'peca', parte: k, tipo: 'orig' }) }, { id: 'adapt', r: `Adaptada, ${dinheiroCheio(precoPeca71(vida, k, 'adapt'))}`, ef: 'Chega hoje. Funciona, mas quem entende percebe', acao: A({ acao: 'peca', parte: k, tipo: 'adapt' }) }]} />
      {k === 'interior' && o.partes.eletrica!.q === undefined && <p className="nota">Os fios passam por baixo do carpete. Melhor a elétrica primeiro.</p>}</>
      : cheio ? <p className="nota">{titulo}: a peça está escolhida. Quem trabalha nela se decide no ano que vem.</p> : <><h4>{titulo}: quem faz?</h4>
        <Opcoes71 vida={vida} agir={agir} ops={ajudantes71(vida, k).map(a => ({ id: a.id, r: a.id === 'eu' ? flex(vida.eu.genero, 'Você, sozinho', 'Você, sozinha', 'Você, sem ajuda') : a.id === 'oficina' ? `Mandar para a oficina, ${dinheiroCheio(a.custo)}` : `Você e ${a.nome}`, ef: `${a.porque ? `${a.porque.charAt(0).toUpperCase()}${a.porque.slice(1)}. ` : ''}${meses(a.meses)}. Fica: ${min(palavra(a.nota))}${a.laco ? '. O laço melhora' : ''}`, acao: A({ acao: 'fazer', parte: k, quem: a.id }) }))} /></>}
  </Bloco71>;
}

function Pintura({ vida, agir, o, moto, cor, setCor, dois, setDois }: P & { o: Obra71; moto: boolean; cor: number; setCor: (n: number) => void; dois: boolean; setDois: (x: boolean) => void }) {
  return <Bloco71 titulo="A cor">
    <div className="cores71" role="group" aria-label="A cor">{CORES71.map(([n, h], i) => <button key={n} type="button" aria-pressed={cor === i} onClick={() => setCor(i)}><i style={{ background: h }} /><span>{n}{i === o.orig ? ', de fábrica' : ''}</span></button>)}</div>
    {!moto && <Fichas71 rotulo="O teto" valor={dois ? 'dois' : 'um'} itens={[['um', 'Uma cor só'], ['dois', 'Teto claro']]} aoMudar={x => setDois(x === 'dois')} />}
    <Opcoes71 vida={vida} agir={agir} ops={[{ id: 'cabine', r: `Cabine de pintura, ${dinheiroCheio(precoPintura71(vida, 'cabine'))}`, ef: '1 mês. Brilho de vitrine', acao: A({ acao: 'pintar', cor, dois: dois && !moto, onde: 'cabine' }) }, { id: 'casa', r: `Pintar por conta própria, ${dinheiroCheio(precoPintura71(vida, 'casa'))}`, ef: '2 meses. De longe, perfeito. De perto, um mosquito para sempre', acao: A({ acao: 'pintar', cor, dois: dois && !moto, onde: 'casa' }) }]} />
    <p className="nota">A plaqueta diz {CORES71[o.orig][0]}{moto ? '' : ', uma cor só'}. Outra escolha agrada a você e custa pontos na categoria Original.</p>
  </Bloco71>;
}

function Partida({ vida, agir, o, moto }: P & { o: Obra71; moto: boolean }) {
  const [afog, setAfog] = useState<'solto' | 'meio' | 'puxado'>('solto'), [pis, setPis] = useState(0), inj = injetado71(vida);
  const junto = [...new Set(o.ajudou)].map(id => vida.pessoas[id]).filter(p => p?.vivo);
  if (o.ligou) return <Bloco71 titulo="Está funcionando"><p className="fala70" role="status">{o.som}</p>{junto.length > 0 && <div className="roda71">{junto.map(p => <Rosto70 key={p.id} vida={vida} p={p} t={56} />)}</div>}<BotaoAcao vida={vida} agir={agir} variante="principal" acao={A({ acao: 'encontro_ir' })}>Ir para {nomeDoEncontro71(vida)}</BotaoAcao></Bloco71>;
  const virou = (a: Acao) => { const deu = agir(a); if (deu) setPis(0); return deu; };
  return <Bloco71 titulo="A primeira partida">
    <p className="fala70" role="status">{o.som ?? 'Silêncio. Todo mundo olha para você.'}</p>
    <div className="painel71">
      {!inj && <div><h4>Afogador</h4><Fichas71 rotulo="Afogador" valor={afog} itens={[['solto', 'Solto'], ['meio', 'No meio'], ['puxado', 'Puxado']]} aoMudar={setAfog} /></div>}
      <div><h4>{inj ? 'Bomba de gasolina' : moto ? 'Punho do acelerador' : 'Acelerador'}</h4><div className="pisar71"><button type="button" className="botao botao--secundario" onClick={() => setPis(pis + 1)}>{inj ? 'Esperar um segundo' : moto ? 'Girar uma vez' : 'Pisar uma vez'}</button><span aria-live="polite">{pis === 0 ? 'Ainda nada' : inj ? `${pis} ${pis === 1 ? 'segundo' : 'segundos'}` : `${pis} ${pis === 1 ? 'vez' : 'vezes'}`}</span></div></div>
      <div><h4>{moto ? 'Fôlego' : 'Bateria'}</h4><p className="bat71" role="img" aria-label={`Dá para mais ${o.bat} ${o.bat === 1 ? 'tentativa' : 'tentativas'}`}>{[0, 1, 2, 3].map(i => <i key={i} className={i < o.bat ? 'on' : ''} />)}</p></div>
    </div>
    {o.bat > 0 ? <BotaoAcao vida={vida} agir={virou} variante="principal" acao={A({ acao: 'chave', pis, afog })}>{moto && !inj ? 'Descer o pé no pedal' : 'Virar a chave'}</BotaoAcao> : <Opcoes71 vida={vida} agir={agir} ops={[{ id: 'empurrar', r: 'Empurrar na ladeira', ef: 'Com quem estiver por perto, de chinelo mesmo', acao: A({ acao: 'empurrar' }) }]} />}
  </Bloco71>;
}

function Encontro({ vida, agir, o }: P & { o: Obra71 }) {
  const [cat, setCat] = useState<'orig' | 'jeito'>('orig'), partes = Object.values(o.partes), n = partes.filter(p => p!.peca === 'orig').length;
  return <Bloco71 titulo={anoDe(vida.t) < 1960 ? 'O desfile da cidade' : 'O encontro de antigos'}>
    <h4>Em que categoria?</h4>
    <Fichas71 rotulo="Categoria" valor={cat} itens={[['orig', 'Original de fábrica'], ['jeito', 'Do seu jeito']]} aoMudar={setCat} />
    <p className="nota">{cat === 'orig' ? `Contam as peças de época (${n} de ${partes.length}) e a cor da plaqueta.` : 'Contam o estilo e o acabamento. Peça adaptada não atrapalha.'}</p>
    <h4>Como você vai?</h4>
    <Opcoes71 vida={vida} agir={agir} ops={idas71(vida).map(i => ({ id: i.id, r: i.custo ? `${i.rotulo}, ${dinheiroCheio(i.custo)}` : i.rotulo, ef: i.efeito, acao: A({ acao: 'encontro', cat, ida: i.id }) }))} />
  </Bloco71>;
}

const JURADA: Record<Nota71['n'], [string, (o: Obra71, v: number) => string]> = {
  originalidade: ['Originalidade', (o, v) => (v > 85 ? 'Até o parafuso é de época.' : v > 60 ? 'Quase tudo no lugar. Uma adaptação aqui, outra ali.' : `“Isto aqui não veio de fábrica”, e a lanterna parou ${o.partes.motor!.peca === 'adapt' ? 'no motor' : o.partes.lataria!.peca === 'adapt' ? 'na lataria' : 'na cor'}.`)],
  estilo: ['Estilo', (_o, v) => (v > 88 ? 'Gente fazendo fila para ver de perto.' : 'Bonito. Falta coragem em algum canto.')],
  acabamento: ['Acabamento', (o, v) => (v > 88 ? 'A luva branca passou e continuou branca.' : o.pintura! < 80 ? 'Acharam o mosquito na pintura.' : 'Bem cuidado. Uma emenda aparece contra a luz.')],
  mecanica: ['Mecânica', (o, v) => (o.quebrou ? 'Chegou em cima do guincho. Todo mundo viu.' : v > 85 ? 'Pegou na primeira, na frente de todos.' : 'Funciona. A marcha lenta dança um pouco.')],
  historia: ['História', (o, v) => (o.ida === 'caminhao' ? 'Desceu do caminhão limpo demais. Perguntaram se anda.' : v > 84 ? 'Você contou de onde veio, e ninguém olhou o relógio.' : v > 66 ? 'Você contou o que sabia. Deu para prender a turma da frente.' : 'Você contou o que sabia. Era pouco.')]
};
function Premio({ vida, agir, o, b, art }: P & { o: Obra71; b: Veiculo; art: 'o' | 'a' }) {
  const venda = valorDeVenda(b, vida), lucro = venda - o.gasto, q = o.quem ? vida.pessoas[o.quem] : undefined;
  return <>
    <Bloco71 titulo={o.lugar === 1 ? 'Primeiro lugar' : o.lugar! < 4 ? `${o.lugar}º lugar` : 'Sem troféu desta vez'} lado={`${o.total} de 100`}>
      <dl className="notas71">{o.notas!.map(n => <div key={n.n}><dt><b>{JURADA[n.n][0]}</b> <small>{JURADA[n.n][1](o, n.v)}</small></dt><dd><meter min={0} max={100} low={50} high={75} optimum={100} value={n.v} aria-label={`${n.v} de 100`} /><b>{n.v}</b></dd></div>)}</dl>
    </Bloco71>
    <Bloco71 titulo="E agora?">
      <Opcoes71 vida={vida} agir={agir} ops={[
        { id: 'vender', r: `Vender por ${dinheiroCheio(venda)}`, ef: `A obra custou ${dinheiroCheio(o.gasto)}: ${lucro >= 0 ? `sobram ${dinheiroCheio(lucro)}` : `faltam ${dinheiroCheio(-lucro)}`}${q?.vivo && ['avo', 'primeiro_do_pai', 'casamento_dos_pais', 'sogros', 'filho_achou', 'neto'].includes(o.origem ?? '') ? `. O laço com ${q.nome} sente` : ''}`, acao: A({ acao: 'vender' }) },
        { id: 'guardar', r: `Ficar com ${art === 'a' ? 'ela' : 'ele'}`, ef: 'Entra na sua coleção, com a história junto', acao: A({ acao: 'guardar' }) },
        ...prometidos71(vida).map(p => ({ id: p.id, r: `Prometer a ${p.nome}`, ef: 'Fica com você. Na herança, vai para quem ouviu a promessa. O laço melhora', acao: A({ acao: 'prometer', quem: p.id }) }))]} />
    </Bloco71>
  </>;
}

