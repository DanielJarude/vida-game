/** VIDA 70 · a tela: os casos do detetive (o caso, o quadro e quem bate à porta), o escritório e a carreira. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { paisDaVida } from '../../motor/mundo/vida';
import { nomeOcupacao } from '../../motor/sistemas/trabalho';
import { ocupacao } from '../../motor/dados/ocupacoes';
import {
  antigo70, custoDaAjuda70, custoDoPasso70, custoInformante70, curtos70, degrau70, DEGRAUS70, efeitoCurto70, estado70, fama70, historia70, ligacoes70, livroAtual70, naMao70, oferta70, pastaNova70, PROVAS70, provas70, resolvidos70, sobrou70,
  type Caso70, type LivroDoAno70, type OpDetetive70
} from '../../motor/v70/detetive70';
import { dizer70, rosto70, type Gente70 } from '../../motor/v70/dados/molde70';
import { preco70 } from '../../motor/v70/efeitos70';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { acao70, Medida70 } from './pecasLar70';
import { sobDemanda } from '../util/sobDemanda';
import type { Extras71 } from '../v71/pecasPalco71';
import './casos70.css';

/** VIDA 71: a equipe, o caixa e a rodada do ano, no último degrau. */
const Agencia71 = sobDemanda(() => import('../v71/Agencia71').then(m => m.Agencia71));
type P = { vida: Vida; agir: (a: Acao) => boolean };
const A = (op: OpDetetive70 extends infer T ? T extends OpDetetive70 ? Omit<T, 'o'> : never : never) => acao70({ o: 'detetive70', ...op } as OpDetetive70);
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

function Rosto({ vida, g, chave, t }: { vida: Vida; g: Gente70; chave: string; t: number }) {
  return <Retrato especie={undefined} visual={rosto70(`${vida.id}-${chave}`, g.genero, paisDaVida(vida))} genero={g.genero} idade={g.idade} semente={`${vida.id}-${chave}`} tamanho={t} rotulo={g.nome} />;
}
const papel = (c: Caso70, k: string) => { const s = historia70(c.id)?.suspeitos.find(x => x.k === k), f = c.gente[k]?.genero === 'feminino'; return s ? cap(s.papel[f ? 1 : 0]) : ''; };

export function Detetive70({ vida, agir, extras = [] }: P & { abrirPessoa?: (id: string) => void; /** VIDA 71: o que o Trabalho acrescenta às partes. */ extras?: Extras71 }) {
  if (degrau70(vida) < 0) return null;
  const portas = curtos70(vida), d = estado70(vida), aberto = !!d.caso && !d.caso.fim;
  const conta = (aberto || oferta70(vida) ? 1 : 0) + portas.filter(x => !x.feito).length;
  return (
    <Partes67 chave="detetive70" rotulo="Partes do trabalho de detetive" padrao="casos" nivel={3} partes={[
      { id: 'casos' as const, rotulo: 'Casos', oque: 'O caso do ano e quem bate à porta', conta, ver: () => <><OCaso vida={vida} agir={agir} /><NaPorta vida={vida} agir={agir} /></> },
      ...(degrau70(vida) === 3 ? [{ id: 'agencia' as const, rotulo: 'Agência', oque: 'A equipe, os casos do ano dela e o caixa', conta: (vida.agencia71?.ev ? 1 : 0) + (vida.agencia71?.grande?.pronto ? 1 : 0) || undefined, ver: () => <Agencia71 vida={vida} agir={agir} /> }] : []),
      { id: 'escritorio' as const, rotulo: 'Escritório', oque: 'Quem ajuda você e o ano no papel', ver: () => <Escritorio vida={vida} agir={agir} /> },
      { id: 'carreira' as const, rotulo: 'Carreira', oque: 'Os degraus e o seu nome na praça', ver: () => <Carreira vida={vida} agir={agir} /> },
      ...extras
    ]} />
  );
}

function Cena({ vida, c, children }: { vida: Vida; c: Caso70; children?: React.ReactNode }) {
  const h = historia70(c.id)!, x = c.gente.x;
  return <div className="cena70"><Rosto vida={vida} g={x} chave={`caso${c.n}x`} t={88} /><div><h3>{h.titulo}</h3><p>{dizer70(h.abre, c)}</p><small>{cap(h.cliente[x.genero === 'feminino' ? 1 : 0])}, {x.idade} anos. {children}</small></div></div>;
}

function OCaso({ vida, agir }: P) {
  const d = estado70(vida), c = d.caso, nova = oferta70(vida);
  return <>
    {c?.fim && historia70(c.id) && <section aria-label="O último caso">
      <Cena vida={vida} c={c}>Caso encerrado.</Cena>
      <p className="fala70" role="status">{c.fim.texto}</p>
      {c.fim.mudou.length > 0 && <><h4>O que mudou</h4><ul className="conclui70">{c.fim.mudou.map(m => <li key={m}>{m}</li>)}</ul></>}
    </section>}
    {c && !c.fim && historia70(c.id) ? <Investigar key={c.n} vida={vida} agir={agir} c={c} />
      : nova ? <section aria-label="Um caso novo">
        <Cena vida={vida} c={nova}>Paga {dinheiroCheio(nova.paga)} se você resolver. São {nova.dias} dias.</Cena>
        <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'pegar' })} variante="principal">Aceitar o caso</BotaoAcao>
      </section>
      : <p className="nota">O próximo caso grande chega no ano que vem.</p>}
  </>;
}

function Investigar({ vida, agir, c }: P & { c: Caso70 }) {
  const [sel, setSel] = useState<string | null>(null), [msg, setMsg] = useState('');
  const h = historia70(c.id)!, mao = naMao70(c), ls = ligacoes70(c), feitas = ls.filter(l => c.ligadas.includes(l.id));
  const usada = (p: string) => feitas.some(l => l.id.split('+').includes(p));
  const tocar = (p: string) => {
    if (sel === p) return setSel(null);
    if (!sel) { setMsg(''); return setSel(p); }
    const id = [sel, p].sort().join('+'), l = ls.find(x => x.id === id);
    setSel(null);
    setMsg(l ? `${l.contradicao ? 'Contradição. ' : ''}${l.conclui}` : 'Uma não explica a outra.');
    if (l && !c.ligadas.includes(id)) agir(A({ acao: 'ligar', a: sel, b: p }));
  };
  const prova = h.suspeitos.some(s => provas70(c, s.k) >= PROVAS70);
  return (
    <section aria-label="O caso aberto">
      <Cena vida={vida} c={c}>Paga {dinheiroCheio(c.paga)}. {c.dias === 0 ? 'Os dias acabaram.' : c.dias === 1 ? 'Resta 1 dia.' : `Restam ${c.dias} dias.`}</Cena>
      <h4>Aonde ir</h4>
      <p className="nota">Cada visita gasta um dia.</p>
      <div className="lugares70">{h.lugares.map(l => {
        const g = l.quem ? c.gente[l.quem] : undefined, foi = c.idos.includes(l.id);
        const dentro = <>{g && <Rosto vida={vida} g={g} chave={`caso${c.n}${l.quem}`} t={44} />}<span><b>{dizer70(l.nome, c)}</b><small>{foi ? 'Você já foi' : dizer70(l.sobre, c)}</small></span></>;
        return foi || c.dias < 1 ? <div key={l.id} className="lugar70 lugar70--foi">{dentro}</div>
          : <BotaoAcao key={l.id} vida={vida} agir={agir} acao={A({ acao: 'ir', lugar: l.id })}><span className="lugar70">{dentro}</span></BotaoAcao>;
      })}</div>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={[
        { id: 'inf', rotulo: 'Ligar para um informante', sobre: `Custa ${dinheiroCheio(custoDaAjuda70(vida))} e não gasta dia. Uma vez por caso`, acao: A({ acao: 'informante' }) },
        { id: 'mais', rotulo: 'Pedir mais dois dias', sobre: 'O cliente tira um quarto do pagamento', acao: A({ acao: 'mais' }) }
      ]} />
      <h4>O quadro</h4>
      {mao.length ? <>
        {mao.length > 1 && <p className="nota">Toque em duas pistas que se explicam.</p>}
        <div className="quadro70">{mao.map(p => <button type="button" key={p.id} aria-pressed={sel === p.id} className={usada(p.id) ? 'quadro70--usada' : undefined} onClick={() => tocar(p.id)}><b>{p.titulo}</b><small>{p.texto}</small></button>)}</div>
      </> : <p className="nota">Ainda sem pistas. Escolha aonde ir primeiro.</p>}
      <p className={msg ? 'aviso70' : undefined} role="status">{msg}</p>
      {feitas.length > 0 && <><h4>O que você já sabe</h4><ul className="conclui70">{feitas.map(l => <li key={l.id}>{l.conclui}</li>)}</ul></>}
      {mao.length > 2 && <>
        <h4>{dizer70(h.pergunta, c)}</h4>
        <ul className="linhas70">{h.suspeitos.map(s => <li key={s.k} className="linha70">
          <div className="linha70__a"><Rosto vida={vida} g={c.gente[s.k]} chave={`caso${c.n}${s.k}`} t={44} /><span className="linha70__t"><b>{c.gente[s.k].nome}</b><small>{papel(c, s.k)}, {c.gente[s.k].idade} anos</small></span></div>
          <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'acusar', quem: s.k })}>Acusar <span className="sr-only">{c.gente[s.k].nome}</span></BotaoAcao>
        </li>)}</ul>
        <p className="nota">{prova ? 'Você tem como provar.' : 'Sem duas conclusões contra a mesma pessoa, até quem fez escapa. Acusar a pessoa errada derruba o seu nome.'}</p>
      </>}
      <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'largar' })} variante="discreto">Entregar o que tem e encerrar</BotaoAcao>
    </section>
  );
}

function NaPorta({ vida, agir }: P) {
  const d = estado70(vida), nova = pastaNova70(vida), x = d.antigo, a = x && antigo70(x.id), passo = x && a?.passos[x.passo], fechado = d.antigos.find(y => y.t === vida.t);
  const e = x && { gente: x.gente, ano: anoDe(vida.t) };
  const itens: Decisao68[] = curtos70(vida).map(({ c, e: el, feito }) => ({
    id: `${c.id}-${vida.t}`, titulo: dizer70(c.titulo, el), sobre: dizer70(c.sobre, el), corpo: <p>{dizer70(c.texto, el)}</p>, ...(feito ? { feito: feito.texto } : {}),
    opcoes: c.ops.map((o, k) => ({ id: String(k), rotulo: dizer70(o.r, el), efeito: efeitoCurto70(vida, o), acao: A({ acao: 'curto', id: c.id, op: k }) }))
  }));
  if (x && passo && e && x.t < vida.t) itens.push({
    id: `${x.id}-${x.passo}`, titulo: a!.titulo, sobre: `Caso antigo, passo ${x.passo + 1} de ${a!.passos.length}: ${passo.t}`, corpo: <p>{dizer70(passo.x, e)}</p>,
    opcoes: passo.ops.map((o, k) => ({ id: String(k), rotulo: dizer70(o.r, e), efeito: `${o.d ? `Custa ${dinheiroCheio(preco70(vida, o.d))}. ` : ''}${o.ef}.`, acao: A({ acao: 'passo', op: k }) }))
  });
  return <>
    <Decisoes68 vida={vida} agir={agir} titulo="Na porta do escritório" itens={itens} />
    {fechado && <section><h3>{antigo70(fechado.id)?.titulo}</h3><p className="fala70">{fechado.texto}</p></section>}
    {x && x.textos.length > 0 && <section><h3>{a?.titulo}: o que a pasta já diz</h3><ul className="conclui70">{x.textos.map((t, k) => <li key={k}>{t}</li>)}</ul>{x.t >= vida.t && <p className="nota">A próxima pista chega no ano que vem.</p>}</section>}
    {nova && <section><h3>Uma pasta antiga</h3><ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'pasta', rotulo: `Abrir "${nova.titulo}"`, sobre: `${nova.sobre}. Não paga nada; atravessa pelo menos ${nova.passos.length} anos`, acao: A({ acao: 'pasta' }) }]} /></section>}
  </>;
}

const Livro = ({ l, titulo }: { l: LivroDoAno70; titulo: string }) => (
  <table className="conta70"><caption>{titulo}</caption><tbody>
    <tr><th scope="row">Casos</th><td>{dinheiroCheio(l.casos)}</td></tr>
    <tr><th scope="row">Trabalho de rotina</th><td>{dinheiroCheio(l.salario)}</td></tr>
    {l.sala > 0 && <tr><th scope="row">Sala, telefone e gasolina</th><td>{dinheiroCheio(-l.sala)}</td></tr>}
    {l.ajuda > 0 && <tr><th scope="row">Informantes e viagens</th><td>{dinheiroCheio(-l.ajuda)}</td></tr>}
    <tr><th scope="row">Sobra antes dos impostos</th><td>{dinheiroCheio(sobrou70(l))}</td></tr>
  </tbody></table>
);

function Escritorio({ vida, agir }: P) {
  const d = estado70(vida), ultimo = d.livros[d.livros.length - 1];
  return <>
    <section><h3>Quem ajuda você</h3>
      {d.inf.length > 0 ? <ul className="linhas70">{d.inf.map((i, k) => <li key={i.nome} className="linha70"><div className="linha70__a"><Rosto vida={vida} g={{ ...i, sobrenome: '', idade: i.idade + Math.floor((vida.t - i.t) / 12) }} chave={`inf${k}${i.nome}`} t={44} /><span className="linha70__t"><b>{i.nome}</b><small>{cap(i.oque)}. {i.ajudou ? `Ajudou em ${i.ajudou} ${i.ajudou === 1 ? 'caso' : 'casos'}.` : 'Ainda não ligou.'}</small></span></div></li>)}</ul>
        : <p className="nota">Ninguém ainda. Um informante traz as pistas de um lugar sem gastar dia.</p>}
      <ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'contratar', rotulo: 'Procurar um informante', sobre: `${dinheiroCheio(custoInformante70(vida))} por ano`, acao: A({ acao: 'contratar' }) }]} />
    </section>
    <section><h3>O ano no papel</h3><Livro l={livroAtual70(vida)} titulo={`${anoDe(vida.t)}, com o salário do ano inteiro`} />{ultimo && <Livro l={ultimo} titulo={String(ultimo.ano)} />}</section>
  </>;
}

const PEDE = ['Uma vaga numa agência e ficha limpa', 'Curso de detetive e um ano de estrada', 'Três casos resolvidos e três anos na área', 'Seis casos resolvidos e oito anos na área'];
function Carreira({ vida, agir }: P) {
  const d = estado70(vida), g = degrau70(vida), jornal = d.antigos.some(a => a.bem), n = resolvidos70(vida);
  return <>
    <section><h3>Seu nome</h3><p>{fama70(d.rep)}. {n === 0 ? 'Nenhum caso grande resolvido ainda.' : n === 1 ? '1 caso grande resolvido.' : `${n} casos grandes resolvidos.`}</p><Medida70 valor={d.rep} rotulo="Seu nome na praça" /></section>
    <ol className="escada70">
      {DEGRAUS70.map((id, k) => <li key={id} aria-current={k === g ? 'step' : undefined} className={k < g ? 'escada70--feito' : undefined}><b>{cap(nomeOcupacao(vida, ocupacao(id)))}</b><small>{k === g ? 'É onde você está' : k < g ? 'Você passou por aqui' : PEDE[k]}</small></li>)}
      <li className={jornal ? 'escada70--feito' : undefined}><b>Nome que sai no jornal</b><small>{jornal ? 'Você resolveu um caso antigo' : 'Resolver um caso antigo'}</small></li>
    </ol>
    {g > 0 && g < 3 && <ListaDeAcoes68 vida={vida} agir={agir} itens={[g === 1
      ? { id: 'esc', rotulo: 'Abrir o próprio escritório', sobre: `Custa ${dinheiroCheio(custoDoPasso70(vida))}. Os casos pagam inteiro a você, e o aluguel da sala também é seu`, acao: A({ acao: 'escritorio' }) }
      : { id: 'ag', rotulo: 'Montar uma agência com equipe', sobre: `Custa ${dinheiroCheio(custoDoPasso70(vida))}. Dois casos por ano para você, dois dias a mais em cada um, e uma equipe com casos e caixa próprios`, acao: A({ acao: 'agencia' }) }]} />}
    {d.feitos.length > 0 && <section><h3>Casos de antes</h3><ul className="conclui70">{[...d.feitos].reverse().slice(0, 8).map((f, k) => <li key={k}>{f.titulo} ({anoDe(f.t)}): {{ certo: 'resolvido', escapou: 'escapou por falta de prova', errado: 'você acusou a pessoa errada', largou: 'ficou sem resposta' }[f.como]}</li>)}</ul></section>}
  </>;
}
