/** VIDA 71 · a tela do desastre de perto: a hora, os dias, a noite fora, a volta. Sem nenhum, o seguro e o preparo da casa. */
import { useEffect, useRef, useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { listaNatural } from '../../motor/texto';
import { anoDe } from '../../motor/tempo';
import { idadePessoa } from '../../motor/nucleo';
import { cena71, efeitoDoDia71, mudouDeCasa71, ondes71, perigosNaTela71, preparos71, seguro71, tempo71, temSeguro71, titulo71, volta71 } from '../../motor/v71/desastre71';
import { ctx71, itens71, MOCHILA71, type Ctx71 } from '../../motor/v71/desastre/ctx71';
import { acoesDaHora71, aguaNaRua71, FIM_DA_HORA71, fogo71, pesoNaMochila71 } from '../../motor/v71/desastre/hora71';
import { acoesDoDia71, jogoDosDias71, NOME_DO_TURNO71, RESERVAS71, TURNOS71 } from '../../motor/v71/desastre/dias71';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Passos70, Rosto70 } from '../v70/pecasLar70';
import { Cena71 } from './Cena71';
import './desastre71.css';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void };
const A = (acao: string) => ({ tipo: 'personalizar', op: { o: 'desastre71', acao } } as Acao);
const maiuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function Desastre71({ vida, agir }: P) {
  const x = vida.desastre71?.atual;
  return <div className="desastre71">{!x ? <Calma vida={vida} agir={agir} /> : mudouDeCasa71(vida)
    ? <><h3>{titulo71(vida)}</h3><p>Você já não mora na casa em que isso começou.</p><ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'fim', rotulo: 'Deixar para trás', acao: A('encerrar') }]} /></>
    : <Travessia vida={vida} agir={agir} />}</div>;
}

function Travessia({ vida, agir }: P) {
  const c = ctx71(vida), x = c.x!, cena = cena71(vida), passo = volta71(vida), ultimo = x.diario[x.diario.length - 1];
  const hora = x.fase === 'hora', dias = x.fase === 'dias', rua = x.forma === 'agua' ? (hora ? aguaNaRua71(c, x.rel) : 90) : 0;
  const medida = x.forma === 'agua' ? rua : x.forma === 'fogo' ? fogo71(c, x.rel) : x.rel;
  const etapas = ['agua', 'tremor', 'vento', 'fogo'].includes(x.forma) ? ['A hora', ...(x.fase === 'dias' || x.forma === 'vento' ? ['Os dias'] : []), ...(x.forma === 'vento' && x.saida !== 'carro' ? [] : x.saida === 'cima' ? [] : ['Fora de casa']), 'A volta'] : [];
  const atual = etapas.indexOf({ hora: 'A hora', dias: 'Os dias', fora: 'Fora de casa', volta: 'A volta' }[x.fase]);
  const numero = x.curta ? titulo71(vida) : hora ? relogio(c) : dias ? `${NOME_DO_TURNO71(x.forma)} ${x.turno + 1} de ${TURNOS71(c)}` : x.fase === 'fora' ? 'Fora de casa' : 'A volta';
  const estado = x.curta ? '' : hora ? situacao(c) : dias ? (x.feitosNoTurno >= 2 ? `O ${NOME_DO_TURNO71(x.forma).toLowerCase()} já rendeu o que podia` : `Dá para mais ${2 - x.feitosNoTurno === 1 ? 'uma coisa' : 'duas coisas'}`) : '';
  // Uma decisão nova começa pela pergunta: se o título ficou atrás do relógio (ou fora da tela), a página vai até ele.
  const chave = `${x.fase}|${x.turno}|${cena?.id ?? ''}|${passo?.id ?? ''}|${dias && x.feitosNoTurno >= 2}`, antes = useRef(chave), relogioEl = useRef<HTMLDivElement>(null), decisao = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (antes.current === chave) return;
    antes.current = chave;
    const r = relogioEl.current, d = decisao.current;
    if (!r || !d) return;
    const base = (parseFloat(getComputedStyle(r).top) || 0) + r.offsetHeight + 12, topo = d.getBoundingClientRect().top;
    if (topo < base || topo > window.innerHeight * 0.6) window.scrollTo?.(0, Math.max(0, window.scrollY + topo - base));
  }, [chave]);
  return <>
    <h3>{titulo71(vida)}</h3>
    {!x.curta && etapas.length > 1 && <Passos70 passos={etapas} atual={atual} />}
    <div className="relogio71" ref={relogioEl}><div><b>{numero}</b>{estado && <span>{estado}</span>}</div>{ultimo ? <p role="status">{ultimo}</p> : <p>{abertura(c)}</p>}</div>
    <Cena71 x={x} medida={medida} rotulo={`${c.casa ? 'A sua casa' : `O seu prédio; você mora no ${c.andar ? `${c.andar}º andar` : 'térreo'}`}. ${estado || titulo71(vida)}`} l={{ casa: c.casa, andar: c.andar, dois: c.doisAndares, palafita: c.palafita, praia: c.praia, sitio: c.sitio, carro: !!c.carro, escura: !c.luz || x.feito.includes('chave') || dias }} />
    <Gente vida={vida} c={c} />
    <div ref={decisao}>{dias && !x.curta && <Reservas c={c} />}{cena ? <section aria-label="A decisão de agora"><h3>{cena.titulo}</h3><p>{cena.texto}</p>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={cena.opcoes.map((o, k) => ({ id: `${cena.id}:${k}`, rotulo: o.rotulo, sobre: o.efeito, acao: A(`c:${k}`) }))} /></section>
      : hora ? <Hora vida={vida} agir={agir} c={c} />
        : dias ? <Dias vida={vida} agir={agir} c={c} />
          : x.fase === 'fora' ? (x.onde ? <ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'seguir', rotulo: 'Voltar para casa', acao: A('seguir') }]} />
            : <section><h3>Onde passar as noites</h3><ListaDeAcoes68 vida={vida} agir={agir} itens={ondes71(vida).map(o => ({ id: o.id, rotulo: o.rotulo, sobre: o.efeito, acao: A(`o:${o.id}`) }))} /></section>)
            : passo && <section><h3>{passo.titulo}</h3><p>{passo.texto}</p><ListaDeAcoes68 vida={vida} agir={agir} itens={passo.opcoes.map(o => ({ id: `${passo.id}:${o.id}`, rotulo: o.rotulo, sobre: o.efeito, acao: A(`v:${o.id}`) }))} /></section>}</div>
    {x.diario.length > 1 && <details className="detalhes"><summary>O que já aconteceu ({x.diario.length - 1})</summary><ul>{[...x.diario].slice(0, -1).reverse().map((d, k) => <li key={k}>{d}</li>)}</ul></details>}
  </>;
}
function abertura(c: Ctx71): string {
  const so = c.R.so;
  return ({
    agua: so ? 'A água já tomou o começo da rua e continua subindo. A casa é sua para salvar, e só sua.' : 'A água já tomou o começo da rua e continua subindo.',
    ilhado: `A água tomou a rua. No ${c.andar}º andar o chão está seco, e o prédio inteiro ficou sem saída.`,
    tremor: 'O chão se mexeu sem avisar ninguém.', vento: 'Ainda faz sol. O aviso diz que é por pouco tempo.', fogo: 'O céu ficou cor de laranja, e a cinza chegou antes do fogo.',
    fumaca: 'O fogo está longe. A fumaça, não.', calor: 'Faz dias que ninguém dorme direito.', seca: 'A torneira tossiu, cuspiu ar e parou.'
  })[c.x!.forma];
}
function relogio(c: Ctx71): string {
  const x = c.x!, falta = FIM_DA_HORA71(c) - x.rel;
  return x.forma === 'tremor' ? (x.rel ? `${x.rel} min depois` : 'Agora mesmo') : `Faltam ${tempo71(x, Math.max(x.forma === 'vento' ? 0.5 : 1, falta))}`;
}
function situacao(c: Ctx71): string {
  const x = c.x!;
  return x.forma === 'agua' ? `Água na rua: ${aguaNaRua71(c, x.rel)} cm` : x.forma === 'fogo' ? `Fogo a ${String(fogo71(c, x.rel)).replace('.', ',')} km` : x.forma === 'vento' ? (x.rel >= 8 ? 'A estrada fechou' : `A estrada fecha em ${tempo71(x, 8 - x.rel)}`) : 'Pode tremer de novo';
}
function Gente({ vida, c }: { vida: Vida; c: Ctx71 }) {
  const x = c.x!, pronto = (p: Pessoa) => (x.prontos.includes(p.id) || (p === c.velho && x.prontos.includes('velho')) || (p === c.bebe && x.prontos.includes('bebe')));
  const l = [...c.R.mora.filter(m => !m.p.especie).map(m => m.p), ...c.R.bichos].slice(0, 8);
  if (!l.length) return null;
  return <ul className="gente71" aria-label="Quem está com você">{l.map(p => <li key={p.id}><Rosto70 vida={vida} p={p} t={40} /><span><b>{p.nome}</b><small>{x.fase === 'hora' && pronto(p) ? 'Pronto para sair'.replace('Pronto', p.genero === 'feminino' ? 'Pronta' : 'Pronto') : p.especie ? (x.fase === 'hora' ? 'Ainda não está com você' : maiuscula(p.especie)) : (i => (i < 1 ? 'Menos de 1 ano' : i === 1 ? '1 ano' : `${i} anos`))(idadePessoa(vida, p))}</small></span></li>)}</ul>;
}
function Reservas({ c }: { c: Ctx71 }) {
  return <dl className="reservas71">{RESERVAS71[jogoDosDias71(c.x!.forma)].map(k => { const n = c.x!.med[k.id] ?? 0; return <div key={k.id} className={n < 30 ? 'reservas71--baixa' : undefined}><dt>{k.nome}</dt><dd aria-hidden="true"><i><i style={{ width: `${n}%` }} /></i></dd><dd>{n}</dd></div>; })}</dl>;
}
function Hora({ vida, agir, c }: P & { c: Ctx71 }) {
  const [modo, setModo] = useState<'levar' | 'subir'>('levar');
  const x = c.x!, l = acoesDaHora71(c), g = (k: string) => l.filter(a => a.grupo === k), sobe = g('subir'), usa = modo === 'subir' && sobe.length ? 'subir' : 'levar', coisas = g(usa), salvas = itens71(c).filter(i => x.levou.includes(i.id) || x.alto.includes(i.id));
  const lista = (k: string) => g(k).map(a => ({ id: a.id, rotulo: a.rotulo, sobre: `${a.sobre ? `${a.sobre}. ` : ''}${a.min ? maiuscula(tempo71(x, a.min)) : ''}`.trim(), acao: A(`h:${a.id}`) }));
  return <>
    {g('gente').length > 0 && <section><h3>{c.R.so ? 'Quem precisa de você' : 'A gente da casa'}</h3><ListaDeAcoes68 vida={vida} agir={agir} itens={lista('gente')} /></section>}
    <section><h3>{c.crianca ? 'A sua mochila' : 'O que salvar'}</h3>
      {sobe.length > 0 && <div className="modo71" role="group" aria-label="Para onde vai">{(['levar', 'subir'] as const).map(k => <button key={k} type="button" className={`botao ${usa === k ? 'botao--principal' : 'botao--secundario'}`} aria-pressed={usa === k} onClick={() => setModo(k)}>{k === 'levar' ? `Na mochila (${pesoNaMochila71(c)} de ${MOCHILA71(c)})` : 'Pôr no alto'}</button>)}</div>}
      {!sobe.length && <p className="nota">Mochila: {pesoNaMochila71(c)} de {MOCHILA71(c)}</p>}
      {coisas.length ? <div className="coisas71">{coisas.map(a => <BotaoAcao key={a.id} vida={vida} agir={agir} acao={A(`h:${a.id}`)} semMotivo><b>{maiuscula(a.rotulo)}</b><small>{a.nao ?? `${maiuscula(tempo71(x, a.min))}. ${a.sobre}`}</small></BotaoAcao>)}</div> : <p>Não há mais nada para {usa === 'levar' ? 'pôr na mochila' : 'levantar do chão'}.</p>}
      {salvas.length > 0 && <p className="salvo71">Já salvo: {listaNatural(salvas.map(i => i.nome))}.</p>}
    </section>
    {g('casa').length > 0 && <section><h3>A casa</h3><ListaDeAcoes68 vida={vida} agir={agir} itens={lista('casa')} /></section>}
    {g('sair').length > 0 ? <section><h3>Ir embora</h3><ListaDeAcoes68 vida={vida} agir={agir} itens={lista('sair')} /></section> : c.crianca && <p className="nota">Quem diz a hora de sair são os adultos.</p>}
  </>;
}
function Dias({ vida, agir, c }: P & { c: Ctx71 }) {
  const x = c.x!, l = acoesDoDia71(c), cheio = x.feitosNoTurno >= 2, ultimo = x.turno + 1 >= TURNOS71(c), nome = NOME_DO_TURNO71(x.forma).toLowerCase();
  return <section><h3>{cheio ? 'O fim do dia'.replace('dia', nome) : 'O que fazer hoje'.replace('hoje', x.forma === 'seca' ? 'neste mês' : 'hoje')}</h3>
    {!cheio && <ListaDeAcoes68 vida={vida} agir={agir} itens={l.map(a => ({ id: a.id, rotulo: a.rotulo, sobre: efeitoDoDia71(c, a), acao: A(`d:${a.id}`) }))} />}
    <div className="grupo-acoes grupo-acoes--linha"><BotaoAcao vida={vida} agir={agir} variante={cheio ? 'principal' : 'secundario'} acao={A('virar')}>{ultimo ? `Passar o último ${nome}` : `Passar para o próximo ${nome}`}</BotaoAcao></div>
  </section>;
}

function Calma({ vida, agir }: P) {
  const e = vida.desastre71, antigos = (e?.passados ?? []).filter(q => q.t !== vida.t).reverse(), s = seguro71(vida), tem = temSeguro71(vida), p = preparos71(vida), perigos = perigosNaTela71(vida), fim = e?.passados[e.passados.length - 1];
  return <>
    {fim && fim.t === vida.t && <section><h3>Passou</h3><p role="status">{fim.fim}</p></section>}
    {s && <section><h3>O seguro da casa</h3><p>{tem ? `Você paga ${dinheiroCheio(s.mes)} por mês. ${s.sobre}.` : 'A casa está sem seguro.'}</p>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={[tem ? { id: 'fim', rotulo: 'Cancelar o seguro', sobre: `Sobram ${dinheiroCheio(s.mes)} por mês`, acao: A('seguro:fim') } : { id: 'seg', rotulo: 'Fazer o seguro', sobre: `${dinheiroCheio(s.mes)} por mês. ${s.sobre}`, acao: A('seguro') }]} /></section>}
    {p.length > 0 && <section><h3>Preparar a casa</h3><p>{perigos.length ? `O que esta cidade conhece: ${listaNatural(perigos.map(q => q.replace(/^[oa] /, '')))}.` : 'Esta cidade costuma ser tranquila.'}</p>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={p.filter(q => !q.feito).map(q => ({ id: q.id, rotulo: q.nome, sobre: `${q.sobre}. Custa ${dinheiroCheio(q.custo)}`, acao: A(`p:${q.id}`) }))} />
      {p.some(q => q.feito) && <p className="salvo71">Já feito: {listaNatural(p.filter(q => q.feito).map(q => q.nome.charAt(0).toLowerCase() + q.nome.slice(1)))}.</p>}</section>}
    {antigos.length > 0 && <section><h3>O que a casa já viu</h3><ul>{antigos.map(q => <li key={q.t}><b>{anoDe(q.t)}</b> {q.fim}</li>)}</ul></section>}
  </>;
}
