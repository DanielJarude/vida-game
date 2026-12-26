/** VIDA 70 · a tela: o reality show (a porta de entrada, a temporada semana a semana e a fama depois). */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Genero, Vida } from '../../motor/tipos';
import { paisDaVida } from '../../motor/mundo/vida';
import {
  chanceDaInscricao70, chancesNaProva70, confiancaEmPalavras70, conviteAberto70, efeitoProposta70, efeitoR70, emCurso70, empregoNoReality70, ENERGIA70, formatosNoAno70, naCasa70, propostas70, publicoEmPalavras70, quemAjudar70, situacao70, ultima70,
  type OpReality70, type Participante70, type Temporada70, type Video70
} from '../../motor/v70/reality70';
import { DEFESAS70, ESTRATEGIAS70, FORMATOS70, JEITOS_R70, PROVAS_70, SEGREDOS_R70, type Formato70 } from '../../motor/v70/dados/reality70dados';
import { rosto70 } from '../../motor/v70/dados/molde70';
import { portaReality70 } from '../../motor/sistemas/portas70';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { sobDemanda } from '../util/sobDemanda';
import { acao70, Medida70, Passos70 } from './pecasLar70';
import './casos70.css';
import './reality70.css';

/** VIDA 71: a cozinha, a ilha e a música têm tela própria, e só ela carrega quando há temporada. */
const Reality71 = sobDemanda(async () => (await import('../v71/Reality71')).Reality71);

type P = { vida: Vida; agir: (a: Acao) => boolean };
const A = (op: OpReality70 extends infer T ? T extends OpReality70 ? Omit<T, 'o'> : never : never) => acao70({ o: 'reality70', ...op } as OpReality70);
const cem = (x: number) => `${Math.round(x * 100)}%`;
const chaveDe = (t: Temporada70, p: Participante70) => `r${t.n}-${t.ano}-${p.id}`;

function Rosto({ vida, chave, g, t }: { vida: Vida; chave: string; g: { nome: string; genero: Genero; idade: number }; t: number }) {
  return <Retrato especie={undefined} visual={rosto70(`${vida.id}-${chave}`, g.genero, paisDaVida(vida))} genero={g.genero} idade={g.idade} semente={`${vida.id}-${chave}`} tamanho={t} rotulo={g.nome} />;
}

export function Reality70({ vida, agir }: P & { abrirPessoa?: (id: string) => void }) {
  const t = vida.reality70?.temporada, curso = emCurso70(vida);
  const novo = vida.reality71;
  if (!novo && !portaReality70(vida) && !ultima70(vida)) return null;
  return (
    <section className="divisao__secao" aria-label="Reality show" id="reality70">
      <h2 className="secao-fio">{novo ? FORMATOS70[novo.f].nome : t ? FORMATOS70[t.formato].nome : 'Reality show'}</h2>
      {novo && <Reality71 vida={vida} agir={agir} {...(novo.fim ? { sobra: sobra71(vida, agir) } : {})} />}
      {novo ? null : curso ? <Semana key={`${curso.n}-${curso.semana}-${curso.fase}`} vida={vida} agir={agir} t={curso} /> : <><Fim vida={vida} /><Depois vida={vida} agir={agir} /><Porta vida={vida} agir={agir} /></>}
    </section>
  );
}

/* ------------------------------------------------------------------ a porta */

const VIDEOS: { id: Video70; r: string; s: string }[] = [
  { id: 'verdade', r: 'Um vídeo simples e sincero', s: 'Funciona igual para todo mundo' }, { id: 'graca', r: 'Um vídeo engraçado', s: 'Melhor para quem já fez teatro' }, { id: 'choro', r: 'Um vídeo contando um momento difícil', s: 'Melhor para quem passa por um' }
];
function Porta({ vida, agir }: P) {
  const c = conviteAberto70(vida), fs = formatosNoAno70(vida), [f, setF] = useState<Formato70>(fs[0] ?? 'casa'), e = empregoNoReality70(vida), i = vida.reality70?.inscricao;
  if (!portaReality70(vida)) return null;
  if (c) {
    const dados = (x: Formato70) => ({ id: x, rotulo: `Entrar no "${FORMATOS70[x].nome}"`, efeito: `${FORMATOS70[x].sobre}. ${e.texto}`, acao: A({ acao: 'aceitar', formato: x }) });
    const podem = c.formato && fs.includes(c.formato) ? [c.formato] : fs.slice(0, 3);
    return <Decisoes68 vida={vida} agir={agir} titulo="O convite" itens={[{ id: `convite-${c.t}`, titulo: c.famoso ? 'Querem você no elenco de famosos' : 'Há uma vaga para você', sobre: 'Vale até o fim do ano', corpo: <p>O programa leva até três meses. O que você deixa em casa e no trabalho continua acontecendo.</p>, opcoes: [...podem.map(dados), { id: 'nao', rotulo: 'Recusar', efeito: 'Nada muda na sua vida.', acao: A({ acao: 'recusar' }) }] }]} />;
  }
  if (i) return <p>Você se inscreveu no "{FORMATOS70[i.formato].nome}". A resposta chega no ano que vem.</p>;
  return <>
    <p>Qualquer pessoa adulta pode se inscrever, uma vez por ano. {e.texto}</p>
    {fs.length > 1 && <label className="escolha70">O programa<select value={f} onChange={ev => setF(ev.target.value as Formato70)}>{fs.map(x => <option key={x} value={x}>{FORMATOS70[x].nome}</option>)}</select></label>}
    <p className="nota">{FORMATOS70[f].sobre}.</p>
    <ListaDeAcoes68 vida={vida} agir={agir} itens={VIDEOS.map(x => ({ id: x.id, rotulo: x.r, sobre: `${x.s}. Chance de chamarem: ${cem(chanceDaInscricao70(vida, f, x.id))}`, acao: A({ acao: 'inscrever', formato: f, video: x.id }) }))} />
  </>;
}

/* ------------------------------------------------------------------ a temporada */

function Semana({ vida, agir, t }: P & { t: Temporada70 }) {
  const casa = naCasa70(t), passo = t.fase === 'prova' ? 0 : t.fase === 'casa' ? 1 : 2, sozinha = t.fase === 'final';
  return <>
    <div className="saldo70"><b>{sozinha ? 'A final' : `Semana ${t.semana}`}</b><span>{casa.length + 1} pessoas na disputa</span></div>
    <p>{publicoEmPalavras70(t.pub)}.</p><Medida70 valor={t.pub} rotulo="Como o público está com você" />
    {!sozinha && <Passos70 passos={['Prova', 'Convivência', 'Votação']} atual={passo} />}
    {t.fase === 'prova' && <Prova vida={vida} agir={agir} t={t} />}
    {t.fase === 'casa' && <Casa vida={vida} agir={agir} t={t} />}
    {(t.fase === 'berlinda' || t.fase === 'final') && <Defesa vida={vida} agir={agir} t={t} />}
    {t.fase !== 'casa' && <Elenco vida={vida} t={t} />}
    <div className="saidas70">
      {!sozinha && <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'correr' })} variante="discreto">Deixar a semana correr</BotaoAcao>}
      <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'resto' })} variante="discreto">Ver como termina, sem jogar</BotaoAcao>
    </div>
    <Registro t={t} n={4} />
  </>;
}
const Registro = ({ t, n = 7 }: { t: Temporada70; n?: number }) => t.log.length > 0 ? <section className="diario70"><h3>O que aconteceu</h3><ul>{t.log.slice(0, n).map((l, k) => <li key={k}><span>Semana {l.s}</span> {l.texto}</li>)}</ul></section> : null;

function Prova({ vida, agir, t }: P & { t: Temporada70 }) {
  const p = PROVAS_70[t.prova], q = quemAjudar70(t), calma = chancesNaProva70(vida, t, 'calma'), tudo = chancesNaProva70(vida, t, 'tudo'), ajuda = chancesNaProva70(vida, t, 'ajudar');
  return <section>
    <h3>A prova do líder: {p.nome}</h3>
    <p>{p.texto} Quem vence não pode ser votado e indica uma pessoa.</p>
    <ListaDeAcoes68 vida={vida} agir={agir} itens={[
      { id: 'tudo', rotulo: 'Dar tudo', sobre: `${cem(tudo.eu)} de chance; sobra uma energia a menos na semana`, acao: A({ acao: 'prova', como: 'tudo' }) },
      { id: 'calma', rotulo: 'Ir com calma', sobre: `${cem(calma.eu)} de chance`, acao: A({ acao: 'prova', como: 'calma' }) },
      { id: 'ajudar', rotulo: `Ajudar ${q.nome} a ganhar`, sobre: `${cem(ajuda[q.id])} para ${q.nome}, ${cem(ajuda.eu)} para você; ${q.nome} confia mais em você`, acao: A({ acao: 'prova', como: 'ajudar' }) }
    ]} />
  </section>;
}

/** O rosto, o jeito e quanto cada um confia em você. Tocar escolhe com quem falar. */
function Elenco({ vida, t, sel, escolher }: { vida: Vida; t: Temporada70; sel?: string; escolher?: (id: string) => void }) {
  const [aberta, abrir] = useState<string | undefined>();
  const atual = escolher ? sel : aberta, p = !escolher && naCasa70(t).find(x => x.id === aberta);
  return <>
    <ul className="elenco70" aria-label="Quem está no programa">{naCasa70(t).map(x => <li key={x.id}><button type="button" aria-pressed={atual === x.id} onClick={() => (escolher ?? (id => abrir(a => (a === id ? undefined : id))))(x.id)}>
      <Rosto vida={vida} chave={chaveDe(t, x)} g={x} t={56} /><b>{x.nome}</b><small>{t.lider === x.id ? 'Líder' : x.alia ? 'Sua aliança' : JEITOS_R70[x.jeito].n}</small><Medida70 valor={x.conf} rotulo={`Quanto ${x.nome} confia em você`} />
    </button></li>)}</ul>
    {p && <div className="pessoa70"><Quem x={p} /></div>}
  </>;
}
const Quem = ({ x }: { x: Participante70 }) => <>
  <h4>{x.nome}, {x.idade} anos</h4>
  <p>{JEITOS_R70[x.jeito].n}. {confiancaEmPalavras70(x.conf)}.{x.sabeEstrategia ? ` Você percebeu que ${ESTRATEGIAS70[x.estrategia]}.` : ''}{x.sabe ? ` Contou que ${SEGREDOS_R70[x.segredo]}.` : ''}{x.desconfia && x.alia ? ' Muda de assunto quando se fala de voto.' : ''}</p>
</>;

function Casa({ vida, agir, t }: P & { t: Temporada70 }) {
  const casa = naCasa70(t), [sel, setSel] = useState<string>(casa[0].id), [alvo, setAlvo] = useState('');
  const p = casa.find(x => x.id === sel) ?? casa[0], outros = casa.filter(x => x.id !== p.id), sobre = outros.find(x => x.id === alvo) ?? outros[0], s = situacao70(t), souLider = t.lider === 'eu';
  const itens: Decisao68[] = s && t.sit ? [{ id: `${t.sit.id}-${t.semana}`, titulo: s.dizer(s.s.t), corpo: <p>{s.dizer(s.s.x)}</p>, ...(t.sit.feito ? { feito: t.sit.feito } : {}), opcoes: s.s.ops.map(([r, m], k) => ({ id: String(k), rotulo: s.dizer(r), efeito: efeitoR70(t, m), acao: A({ acao: 'sit', op: k }) })) }] : [];
  const F = (que: Extract<OpReality70, { acao: 'fazer' }>['que'], mais: { quem?: string; alvo?: string } = {}) => A({ acao: 'fazer', que, ...mais });
  return <>
    <Decisoes68 vida={vida} agir={agir} titulo="Aconteceu hoje" itens={itens} />
    <section>
      <h3>Sua semana</h3>
      <p>{t.energia > 0 ? `Energia: ${t.energia} de ${ENERGIA70}. Cada gesto gasta uma.` : 'A energia da semana acabou. Falta votar.'}</p>
      {t.energia > 0 && <>
        <Elenco vida={vida} t={t} sel={p.id} escolher={setSel} />
        <div className="pessoa70">
          <Quem x={p} />
          <ListaDeAcoes68 vida={vida} agir={agir} itens={[
            { id: 'conversar', rotulo: 'Conversar', sobre: `${p.nome} confia mais em você e pode deixar escapar alguma coisa`, acao: F('conversar', { quem: p.id }) },
            { id: 'aliar', rotulo: 'Propor aliança', sobre: 'Costuma votar com você. Pode trair', acao: F('aliar', { quem: p.id }) },
            { id: 'confrontar', rotulo: p.sabe ? 'Contar o segredo na frente de todos' : 'Confrontar', sobre: p.sabe ? 'O público adora; a casa, não' : 'O público gosta quando a pessoa não é querida', acao: F('confrontar', { quem: p.id }) },
            { id: 'segredo', rotulo: 'Contar um segredo seu', sobre: `${p.nome} confia bem mais em você e o público se aproxima. As câmeras ouvem. Uma vez por temporada`, acao: F('segredo', { quem: p.id }) },
            ...(sobre ? [{ id: 'mentir', rotulo: `Mentir sobre ${sobre.nome}`, sobre: `${p.nome} pode passar a votar em ${sobre.nome}. Em 1 de cada 3 vezes, descobrem`, acao: F('mentir', { quem: p.id, alvo: sobre.id }) }] : [])
          ]} />
          {outros.length > 1 && <label className="escolha70">Mentir sobre quem<select value={sobre?.id} onChange={e => setAlvo(e.target.value)}>{outros.map(x => <option key={x.id} value={x.id}>{x.nome}</option>)}</select></label>}
        </div>
        <h4>Para a casa toda</h4>
        <ListaDeAcoes68 vida={vida} agir={agir} itens={[
          { id: 'cozinhar', rotulo: 'Cozinhar para todos', sobre: 'Todos confiam um pouco mais em você, se der certo', acao: F('cozinhar') },
          { id: 'descansar', rotulo: 'Descansar', sobre: 'O estresse cai e a próxima prova fica mais fácil', acao: F('descansar') }
        ]} />
      </>}
    </section>
    <section>
      <h3>{souLider ? 'Você é líder: quem vai para a votação do público?' : 'Seu voto'}</h3>
      <p className="nota">{souLider ? 'A casa escolhe a outra pessoa.' : `${casa.find(x => x.id === t.lider)?.nome} lidera e indica uma pessoa. A casa vota em outra. O público tira uma das duas.`}{t.energia > 0 ? ' Votar encerra a semana.' : ''}</p>
      <div className="votos70"><ListaDeAcoes68 vida={vida} agir={agir} itens={casa.filter(x => x.id !== t.lider).map(x => ({ id: x.id, rotulo: `${souLider ? 'Indicar' : 'Votar em'} ${x.nome}`, sobre: x.alia ? 'É da sua aliança' : confiancaEmPalavras70(x.conf), acao: A({ acao: 'votar', quem: x.id }) }))} /></div>
    </section>
  </>;
}

function Defesa({ vida, agir, t }: P & { t: Temporada70 }) {
  const outro = t.elenco.find(p => p.id === t.ind.find(q => q !== 'eu')), final = t.fase === 'final';
  const ops = DEFESAS70.filter(d => !final || d.id !== 'ataque');
  return <Decisoes68 vida={vida} agir={agir} titulo={final ? 'A última fala' : 'O público decide'} itens={[{
    id: `defesa-${t.semana}`, titulo: final ? 'Três pessoas, um prêmio' : `Você ou ${outro?.nome ?? 'outra pessoa'}`, sobre: final ? 'Você tem um minuto antes do resultado' : 'Você tem um minuto para falar',
    corpo: <p>{final ? `${naCasa70(t).map(p => p.nome).join(' e ')} já falaram. Falta você.` : `${t.log[0]?.texto ?? ''}`}</p>, opcoes: ops.map(d => ({ id: d.id, rotulo: d.r, efeito: `${d.sobre}.`, acao: A({ acao: 'defesa', id: d.id }) }))
  }]} />;
}

/* ------------------------------------------------------------------ depois */

function Fim({ vida }: { vida: Vida }) {
  const t = vida.reality70?.temporada;
  if (!t?.fim) return null;
  return <section aria-label="Como terminou"><p className="fala70" role="status">{t.fim.texto}</p><h3>O que mudou</h3><ul className="conclui70">{t.fim.mudou.map(m => <li key={m}>{m}</li>)}</ul><Registro t={t} /></section>;
}
function Depois({ vida, agir }: P) {
  const u = ultima70(vida);
  if (!u) return null;
  return <>
    {!vida.reality70?.temporada?.fim && <p>Em {u.ano}, você ficou em {u.lugar}º lugar entre {u.de} pessoas no "{FORMATOS70[u.formato].nome}" e recebeu {dinheiroCheio(u.ganho)}.</p>}
    <Propostas vida={vida} agir={agir} />
    <QuemFica vida={vida} agir={agir} />
  </>;
}
const ficam70 = (v: Vida) => (v.reality70?.ficou ?? []).filter(f => !f.feito);
const itensDaFama = (vida: Vida): Decisao68[] => propostas70(vida).map(({ p, feito }) => ({ id: `${p.id}-${vida.t}`, titulo: p.t, sobre: 'Vale até o fim do ano', corpo: <p>{p.x}</p>, ...(feito ? { feito } : {}), opcoes: p.ops.map((o, k) => ({ id: String(k), rotulo: o.r, efeito: efeitoProposta70(vida, o), acao: A({ acao: 'proposta', id: p.id, op: k }) })) }));
function Propostas({ vida, agir }: P) {
  const itens = itensDaFama(vida);
  return itens.length > 0 ? <Decisoes68 vida={vida} agir={agir} titulo="A fama depois" itens={itens} /> : null;
}
function QuemFica({ vida, agir }: P) {
  const ficam = ficam70(vida);
  return ficam.length > 0 ? <section><h3>Quem fica na sua vida</h3><ul className="linhas70">{ficam.map(f => <li key={f.chave} className="linha70">
      <div className="linha70__a"><Rosto vida={vida} chave={f.chave} g={f} t={44} /><span className="linha70__t"><b>{f.nome}</b><small>{f.como === 'amigo' ? 'Confiou em você até o fim' : 'Saiu de lá sem falar com você'}</small></span></div>
      <div className="linha70__acoes"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'vida', chave: f.chave, sim: true })}>{f.como === 'amigo' ? 'Manter a amizade' : 'Responder na imprensa'}</BotaoAcao><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'vida', chave: f.chave, sim: false })} variante="discreto">Deixar para lá</BotaoAcao></div>
    </li>)}</ul></section> : null;
}
/** VIDA 71: o mesmo depois, repartido nas abas do programa novo. */
const sobra71 = (vida: Vida, agir: P['agir']) => ({ propostas: itensDaFama(vida), ficam: <QuemFica vida={vida} agir={agir} />, gente: ficam70(vida).length });
