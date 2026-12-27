/**
 * VIDA 71.1 · a tela dos presentes: na ficha da pessoa, o que dar (lembrança, carro, casa, joia, dinheiro ou algo seu). Antes de
 * entregar, o que a pessoa vai fazer com aquilo, quem não vai gostar e a conta inteira. E a oferta que fazem a você.
 */
import { useState, type ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import { disponibilidade } from '../../motor/acoes';
import type { Bem, Pessoa, Vida } from '../../motor/tipos';
import { podeTentar } from '../../motor/plausibilidade';
import { parceiro } from '../../motor/nucleo';
import { municipio } from '../../motor/dados/lugares';
import { formaDaVersao, modeloMoradia, modeloVeiculo, nomeDaVersao, versaoVeiculo } from '../../motor/dados/bens';
import { chaveDaFachada, corDoVeiculo, fachadaDe } from '../../motor/dados/pertences';
import { colecao } from '../../motor/sistemas/colecao';
import { nomeDoVeiculo } from '../../motor/sistemas/veiculos';
import { casasPara711, cidadeDaCasa711, custoDosDois711, joias711, leitura711, ofertaDeAgora711, quantias711, quemPode711, veiculosPara711, type OQue711, type OpPresente711 } from '../../motor/v71/presentes711';
import { BotaoAcao } from '../comum';
import { DesenhoVeiculo, MiniaturaDaCasa } from '../jogo/material/Desenhos';
import { dinheiroCheio, dinheiroCurto, formaDoModelo } from '../leituraMaterial';
import { Decisoes68 } from '../v68/Decisoes68';
import './presentes711.css';

type P = { vida: Vida; agir: (a: Acao) => boolean };
const A = (op: OpPresente711 extends infer T ? (T extends OpPresente711 ? Omit<T, 'o'> : never) : never): Acao => ({ tipo: 'personalizar', op: { o: 'presente711', ...op } } as unknown as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ------------------------------------------------------------------ os desenhos */

function Joia({ relogio }: { relogio?: boolean }) {
  return <svg viewBox="0 0 64 48" width="76" height="57" aria-hidden="true">
    <path d="M8 26h48v14a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#6b2737" /><path d="M8 26l5-7h38l5 7z" fill="#8c3a4c" />
    {relogio ? <><path d="M28 2h8v9h-8zM28 25h8v8h-8z" fill="#8a6a3b" /><circle cx="32" cy="18" r="9" fill="#f6f0e2" stroke="#c9a14a" strokeWidth="3" /><path d="M32 12v6l4 2" fill="none" stroke="#3b3030" strokeWidth="1.500" strokeLinecap="round" /></>
      : <><circle cx="32" cy="20" r="8" fill="none" stroke="#d9b04c" strokeWidth="3" /><path d="M27 9l5-6 5 6-5 5z" fill="#bfe3ee" stroke="#6fa9bb" /></>}
  </svg>;
}
const Notas = () => <svg viewBox="0 0 64 48" width="76" height="57" aria-hidden="true"><path d="M6 14h52v28H6z" fill="#f3e7d0" stroke="#b79d74" /><path d="M6 14l26 17 26-17" fill="none" stroke="#b79d74" strokeWidth="2" /><path d="M14 6h36v14L32 31 14 20z" fill="#8fb58a" stroke="#5d8a5a" /><circle cx="32" cy="16" r="5" fill="none" stroke="#5d8a5a" strokeWidth="2" /></svg>;
function DoBem({ b }: { b: Bem }) {
  if (b.tipo === 'veiculo') return <DesenhoVeiculo forma={formaDaVersao(versaoVeiculo(b.versaoId), b.modeloId)} semente={b.id} versaoId={b.versaoId} cor={b.cor ?? corDoVeiculo(b, modeloVeiculo(b.modeloId).categoria).cor} estado={b.estado} mods={b.mods} largura={92} />;
  const f = formaDoModelo(b.modeloId); return <MiniaturaDaCasa forma={f} fachada={fachadaDe(chaveDaFachada(b.municipioId, b.modeloId, b.bairro, b.tCompra), f)} largura={92} />;
}

/* ------------------------------------------------------------------ escolher */

interface Item { id: string; q: OQue711; nome: string; sobre: string; valor: number; desenho: ReactNode; cat?: string }
type Aba = 'lembranca' | 'veiculo' | 'imovel' | 'joia' | 'dinheiro' | 'seu';
const ABAS: [Aba, string][] = [['lembranca', 'Lembrança'], ['veiculo', 'Carro, moto ou bicicleta'], ['imovel', 'Casa'], ['joia', 'Joia ou relógio'], ['dinheiro', 'Dinheiro'], ['seu', 'Algo que é seu']];
const ESTADO: Record<string, string> = { novo: 'novo', bom: 'bom estado', reforma: 'pede reforma' };

function itensDe(v: Vida, p: Pessoa, aba: Aba): Item[] {
  if (aba === 'veiculo') return veiculosPara711(v, p).map(o => { const x = versaoVeiculo(o.versaoId), m = modeloVeiculo(o.modeloId); return { id: o.id, cat: m.categoria, q: { tipo: 'veiculo', oferta: o.id }, nome: x ? nomeDaVersao(x) : m.nome, sobre: `${cap(m.nome)}, ${o.usado ? `usad${m.categoria === 'carro' ? 'o' : 'a'}, ${o.anoFabricacao}` : 'zero'}`, valor: o.preco, desenho: <DesenhoVeiculo forma={formaDaVersao(x, o.modeloId)} semente={o.id} versaoId={o.versaoId} cor={o.cor} estado={o.estado} largura={92} /> }; });
  if (aba === 'imovel') return casasPara711(v, p).map(o => { const f = formaDoModelo(o.modeloId), m = modeloMoradia(o.modeloId); return { id: o.id, q: { tipo: 'imovel', oferta: o.id }, nome: cap(m.nome), sobre: `${o.bairro}, ${ESTADO[o.estado] ?? o.estado}`, valor: o.preco, desenho: <MiniaturaDaCasa forma={f} fachada={fachadaDe(chaveDaFachada(cidadeDaCasa711(v, p), o.modeloId, o.bairro, v.t), f)} largura={92} /> }; });
  if (aba === 'joia') return joias711(v).map(o => ({ id: o.id, q: { tipo: 'joia', oferta: o.id }, nome: cap(o.nome), sobre: o.material ?? o.fabricante ?? '', valor: o.preco, desenho: <Joia relogio={o.categoria === 'relogio'} /> }));
  if (aba === 'dinheiro') return quantias711(v).map(x => ({ id: `d${x}`, q: { tipo: 'dinheiro', valor: x }, nome: dinheiroCheio(x), sobre: 'Na conta', valor: x, desenho: <Notas /> }));
  if (aba !== 'seu') return [];
  return [...v.financas.bens.map((b): Item => ({ id: b.id, q: { tipo: 'bem', id: b.id }, nome: cap(b.tipo === 'veiculo' ? nomeDoVeiculo(b) : b.nome), sobre: b.tipo === 'imovel' ? municipio(b.municipioId).nome : `${b.anoFabricacao ?? ''}`, valor: b.valor, desenho: <DoBem b={b} /> })),
    ...colecao(v).map((c): Item => ({ id: c.id, q: { tipo: 'peca', id: c.id }, nome: cap(c.nome), sobre: c.afeto ? cap(c.afeto) : 'Da sua coleção', valor: c.valor, desenho: <Joia relogio={c.categoria === 'relogio'} /> }))];
}

export function Presentes711({ vida, p, agir, lembrancas }: P & { p: Pessoa; lembrancas: ReactNode }) {
  const [aba, setAba] = useState<Aba>('lembranca'), [cat, setCat] = useState<string>(), [qual, setQual] = useState<string>(), [n, setN] = useState(6);
  const todos = itensDe(vida, p, aba), cats = ['carro', 'moto', 'bicicleta'].filter(c => todos.some(x => x.cat === c)), daCat = cat && cats.includes(cat) ? cat : cats[0];
  const itens = aba === 'veiculo' ? todos.filter(x => x.cat === daCat) : todos, item = itens.find(x => x.id === qual);
  const pode = (x: Item) => podeTentar(disponibilidade(vida, A({ fazer: 'dar', para: p.id, oque: x.q })));
  const cabe = aba === 'seu' ? itens : itens.slice(0, n);
  // Quando o motivo é o mesmo para todos (a idade, o país, o ano), ele aparece uma vez, no alto.
  const motivos = new Set(cabe.map(x => { const d = disponibilidade(vida, A({ fazer: 'dar', para: p.id, oque: x.q })); return podeTentar(d) || d.resgate ? '' : d.motivo ?? ''; }));
  const geral = motivos.size === 1 ? [...motivos][0] : '';
  return (
    <div className="pres711">
      <div className="album__filtros" role="group" aria-label="O que dar">
        {ABAS.map(([id, r]) => <button key={id} type="button" className="chip" aria-pressed={aba === id} onClick={() => { setAba(id); setQual(undefined); setN(6); }}>{r}</button>)}
      </div>
      {aba === 'veiculo' && !item && cats.length > 1 && <div className="album__filtros" role="group" aria-label="Que veículo">{cats.map(c => <button key={c} type="button" className="chip" aria-pressed={daCat === c} onClick={() => { setCat(c); setN(6); }}>{{ carro: 'Carros', moto: 'Motos', bicicleta: 'Bicicletas e patinetes' }[c]}</button>)}</div>}
      {aba === 'lembranca' ? lembrancas : item ? <Entregar vida={vida} agir={agir} para={p} item={item} voltar={() => setQual(undefined)} /> : !itens.length
        ? <p className="nota">{aba === 'seu' ? 'Você ainda não tem carro, imóvel nem peça de valor.' : aba === 'joia' ? 'A sua cidade não tem joalheria com peça à venda neste ano.' : `Nada à venda que sirva para ${p.nome}.`}</p>
        : <>
          {geral && <p className="nota">{geral}</p>}
          {aba === 'imovel' && <p className="nota">À venda em {municipio(cidadeDaCasa711(vida, p)).nome}.</p>}
          <ul className="pres711__lista">
            {cabe.map(x => <li key={x.id}>
              <button type="button" className={`pres711__item${pode(x) ? '' : ' pres711__item--nao'}`} onClick={() => setQual(x.id)}>
                <span className="pres711__desenho">{x.desenho}</span>
                <span className="pres711__texto"><strong>{x.nome}</strong>{x.sobre && <span>{x.sobre}</span>}{aba !== 'dinheiro' && <span>{aba === 'seu' ? `Vale ${dinheiroCurto(x.valor)}` : dinheiroCurto(x.valor)}</span>}</span>
              </button></li>)}
          </ul>
          {itens.length > cabe.length && <button type="button" className="botao botao--discreto" onClick={() => setN(n + 12)}>Mostrar mais</button>}
        </>}
    </div>
  );
}

/** A última olhada: o que muda na vida da pessoa e quanto sai da sua conta. */
function Entregar({ vida, agir, para, item, voltar }: P & { para: Pessoa; item: Item; voltar?: () => void }) {
  const l = leitura711(vida, para.id, item.q); if (!l) return null;
  const c = l.conta, partes: [string, number][] = [['O presente', c.preco], ['Quitar o financiamento', c.quitar], [item.q.tipo === 'bem' && c.papel ? 'Imposto e papéis' : 'Escritura e imposto', c.papel]];
  const linhas = partes.filter(x => x[1] > 0);
  return (
    <section className="pres711__entrega" aria-label={`Dar ${l.nome} a ${para.nome}`}>
      <div className="pres711__cabeca"><span className="pres711__desenho">{item.desenho}</span><div><h4>{item.nome}</h4><p>Para {para.nome}</p></div></div>
      {l.linhas.length > 0 && <ul className="pres711__leitura">{l.linhas.map(x => <li key={x}>{x}</li>)}</ul>}
      {linhas.length > 0 && <dl className="pres711__conta">{linhas.length > 1 && linhas.map(([r, x]) => <div key={r}><dt>{r}</dt><dd>{dinheiroCheio(x)}</dd></div>)}<div className="pres711__total"><dt>Sai da sua conta</dt><dd>{dinheiroCheio(c.total)}</dd></div></dl>}
      <div className="grupo-acoes grupo-acoes--linha">
        <BotaoAcao vida={vida} acao={A({ fazer: 'dar', para: para.id, oque: item.q })} agir={agir} variante="principal" aoAgir={voltar}>{`Dar a ${para.nome}`}</BotaoAcao>
        {voltar && <button type="button" className="botao botao--discreto" onClick={voltar}>Ver outros</button>}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ em Casa e bens */

/** Junto do bem: dar a alguém, ou pôr a casa no nome dos dois. */
export function DarBem711({ vida, agir, bem }: P & { bem: Bem }) {
  const [aberto, setAberto] = useState(false), [id, setId] = useState('');
  const par = parceiro(vida), doisJa = bem.tipo !== 'imovel' || !!bem.rural || (bem.dono === 'casal' && !bem.herdado) || !par || !['morando_junto', 'casamento'].includes(par.vin.romance!.estagio);
  const gente = aberto ? quemPode711(vida, bem.id) : [], p = gente.find(x => x.id === id);
  return (
    <div className="pres711 pres711--bem">
      <div className="grupo-acoes grupo-acoes--linha">
        <button type="button" className="botao botao--discreto" aria-expanded={aberto} onClick={() => { setAberto(x => !x); setId(''); }}>{aberto ? 'Deixar como está' : 'Dar de presente'}</button>
        {!doisJa && <BotaoAcao vida={vida} acao={A({ fazer: 'dois', bem: bem.id })} agir={agir} variante="discreto">{`Pôr também no nome de ${par!.p.nome} (${dinheiroCurto(custoDosDois711(vida))})`}</BotaoAcao>}
      </div>
      {aberto && (vida.moradia.imovelId === bem.id ? <p className="nota">Você mora aqui. Para dar esta casa, mude-se antes.</p>
        : !gente.length ? <p className="nota">Agora não há ninguém que possa receber. Na ficha de cada pessoa aparece o motivo.</p>
          : <label className="campo campo--compacto"><span className="campo__rotulo">Para quem</span>
            <select value={id} onChange={e => setId(e.target.value)}><option value="">Escolha a pessoa</option>{gente.map(x => <option key={x.id} value={x.id}>{x.nome} {x.sobrenome}</option>)}</select></label>)}
      {p && <Entregar vida={vida} agir={agir} para={p} item={{ id: bem.id, q: { tipo: 'bem', id: bem.id }, nome: cap(bem.tipo === 'veiculo' ? nomeDoVeiculo(bem) : bem.nome), sobre: '', valor: bem.valor, desenho: <DoBem b={bem} /> }} />}
    </div>
  );
}

/* ------------------------------------------------------------------ o que oferecem a você */

/** Depois da resposta o cartão continua, com o que aconteceu. `de`: só a oferta desta pessoa (na ficha). */
export function Oferta711({ vida, agir, de }: P & { de?: string }) {
  const achada = ofertaDeAgora711(vida), x = achada && (!de || achada.p.id === de) ? achada : undefined, [viu, setViu] = useState(false);
  if (x && !viu) setViu(true);
  if (!x) return viu ? <div className="pres711"><Decisoes68 vida={vida} agir={agir} nivel="h2" titulo="Um presente para você" itens={[]} /></div> : null;
  const { o, p } = x;
  return (
    <div className="pres711">
      <Decisoes68 vida={vida} agir={agir} nivel="h2" titulo="Um presente para você" itens={[{
        id: `presente711:${o.t}`, titulo: x.titulo, sobre: `${cap(o.nome)}, ${dinheiroCurto(o.valor)}`,
        corpo: <div className="pres711__oferta"><span className="pres711__desenho">{o.bem ? <DoBem b={o.bem} /> : <Joia />}</span><p>{x.texto}</p></div>,
        opcoes: [
          { id: 'aceitar', rotulo: 'Aceitar', efeito: x.cobra ? `É seu. ${p.nome} costuma lembrar do que deu.` : 'É seu, só seu.', acao: A({ fazer: 'responder', como: 'aceitar' }) },
          ...(o.tipo !== 'peca' ? [{ id: 'dividir', rotulo: 'Aceitar e pagar metade', efeito: `Custa ${dinheiroCurto(x.metade)}. Ninguém fica devendo.`, acao: A({ fazer: 'responder', como: 'dividir' }) }] : []),
          { id: 'recusar', rotulo: 'Agradecer e recusar', efeito: 'Nada muda de mãos.', acao: A({ fazer: 'responder', como: 'recusar' }) }
        ]
      }]} />
    </div>
  );
}
