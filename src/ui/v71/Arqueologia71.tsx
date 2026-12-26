/** VIDA 71 · a tela: as expedições de arqueologia. O convite, a preparação, o terreno, o relatório, a peça; o caderno e a carreira. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { ocupacaoOuNula } from '../../motor/dados/ocupacoes';
import { DEGRAUS_ARQ71 } from '../../motor/dados/ocupacoes71';
import { paisDoCatalogo } from '../../motor/mundo/registro';
import { paisDaVida } from '../../motor/mundo/vida';
import { preco70 } from '../../motor/v70/efeitos70';
import { rosto70, type Gente70 } from '../../motor/v70/dados/molde70';
import { abrePortas71, achadoTxt71, casaVista71, contas71, convence71, degrauArq71, destinos71, diasDe71, dizSitio71, escolhas71, estadoArq71, faltaPartir71, fimDaFeita71, nomeDaEquipe71, ofertasArq71, pecaDe71, proximoArq71, sinal71, terminado71, textoNota71, type Exp71, type FeitaArq71, type OpArqueologia71 } from '../../motor/v71/arqueologia71';
import { nomeQ71, sitio71, type Sitio71 } from '../../motor/v71/dados/sitios71';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Partes67 } from '../v67/Partes67';
import { Passos70, Placar70, Rosto70 } from '../v70/pecasLar70';
import { Barranco71, Icone71, icone71, Paisagem71, Vitrine71 } from './Desenhos71';
import type { Extras71 } from './pecasPalco71';
import './oficio71.css';

type P = { vida: Vida; agir: (a: Acao) => boolean };
type PS = P & { x: Exp71; S: Sitio71 };
const A = (op: object): Acao => ({ tipo: 'personalizar', op: { o: 'arqueologia71', ...op } as OpArqueologia71 } as Acao);
const Cara = ({ S, k, g, t = 44 }: { S: Sitio71; k: string; g: Gente70; t?: number }) => <Retrato especie={undefined} visual={rosto70(`${S.id}-${k}`, g.genero, S.pais)} genero={g.genero} idade={g.idade} semente={`${S.id}-${k}`} tamanho={t} rotulo={g.nome} />;
const doLugar = (S: Sitio71, k: string): Gente70 => { const [nome, genero, idade] = S.nomes[k]; return { nome, sobrenome: '', genero, idade }; };
const plural = (n: number, a: string, b: string) => `${n} ${n === 1 ? a : b}`;

export function Arqueologia71({ vida, agir, extras = [] }: P & { extras?: Extras71 }) {
  if (degrauArq71(vida) < 0) return null;
  const x = vida.arqueologia71?.exp, S = x && sitio71(x.s), n = x ? Object.keys(x.tem).length : 0;
  return <Partes67 chave="arqueologia71" nivel={3} rotulo="Partes da arqueologia" padrao="expedicao" partes={[
    { id: 'expedicao' as const, rotulo: 'A expedição', ver: () => (x && S ? <Expedicao vida={vida} agir={agir} x={x} S={S} /> : <Convites vida={vida} agir={agir} />) },
    ...(x && S && x.et ? [{ id: 'caderno' as const, rotulo: 'Caderno de campo', conta: n || undefined, ver: () => <Caderno vida={vida} x={x} S={S} /> }] : []),
    { id: 'carreira' as const, rotulo: 'Carreira', ver: () => <Carreira vida={vida} agir={agir} /> },
    ...extras
  ]} />;
}

function Convites({ vida, agir }: P) {
  const a = estadoArq71(vida), l = ofertasArq71(vida), u = a.feitas[a.feitas.length - 1], fresca = u && vida.t - u.t < 12;
  return <>
    {u && fresca && <Final vida={vida} f={u} />}
    {l.map(S => <section className="bloco71" key={S.id}><h3>{S.lugar}</h3><Paisagem71 S={S} /><p>{S.intro}</p>{abrePortas71(a) && <p className="nota">O seu nome já abre portas: são dois dias a mais.</p>}<BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'aceitar', s: S.id })} variante="principal">Dirigir esta expedição</BotaoAcao></section>)}
    {!l.length && !fresca && <p className="vazio">{degrauArq71(vida) < 1 ? 'Por enquanto, você carrega balde e peneira na expedição dos outros. Para dirigir uma, falta o curso de Arqueologia ou o de História e a vaga de quem escava.' : 'Nenhum convite agora. A equipe ainda está lavando caco da última.'}</p>}
  </>;
}

function Expedicao({ vida, agir, x, S }: PS) {
  return <><h3>{S.lugar}{S.pais === 'BR' ? '' : `, ${paisDoCatalogo(S.pais).nome}`}</h3><Passos70 passos={['Conseguir', 'Escavar', 'Entender', 'A peça']} atual={x.et} />
    {x.et === 0 ? <Conseguir vida={vida} agir={agir} x={x} S={S} /> : x.et === 1 ? <Escavar vida={vida} agir={agir} x={x} S={S} /> : x.et === 2 ? <Entender key={Object.keys(x.escrito).length} vida={vida} agir={agir} x={x} S={S} /> : <Peca vida={vida} agir={agir} x={x} S={S} />}</>;
}

const Fala = ({ vida, q, texto }: { vida: Vida; q?: Pessoa; texto: string }) => (q ? <div className="quem71" style={{ margin: 0 }}><Rosto70 vida={vida} p={q} t={56} /><p>{texto}</p></div> : <p>{texto}</p>);

function Conseguir({ vida, agir, x, S }: PS) {
  const a = estadoArq71(vida), casa = casaVista71(vida, 'casa'), falta = faltaPartir71(vida);
  const itens: Decisao68[] = [
    { id: `verba-${S.id}`, titulo: 'Quem paga a expedição?', sobre: 'A verba decide quantos dias você tem', feito: x.verba && S.verbas[x.verba].n, opcoes: (['edital', 'rico', 'vaquinha'] as const).map(k => ({ id: k, rotulo: S.verbas[k].n, efeito: `${dinheiroCheio(preco70(vida, S.verbas[k].v))} e ${S.verbas[k].d} dias; ${S.verbas[k].ef}`, acao: A({ acao: 'verba', k }) })) },
    { id: `lic-${S.id}`, titulo: 'A licença do terreno', sobre: dizSitio71(vida, S.lic.sobre), feito: x.lic === undefined ? undefined : dizSitio71(vida, S.lic.ops[x.lic][0]), opcoes: S.lic.ops.map((o, k) => ({ id: String(k), rotulo: dizSitio71(vida, o[0]), efeito: o[1], acao: A({ acao: 'licenca', op: k }) })) }
  ];
  if (casa) itens.push({ id: `casa-${x.casa!.id}`, titulo: casa.titulo, sobre: casa.sobre, corpo: <Fala vida={vida} q={casa.q} texto={casa.texto} />, feito: casa.dito, opcoes: casa.ops.map(o => ({ id: String(o.i), rotulo: o.rotulo, efeito: o.ef, acao: A({ acao: 'casa', op: o.i }) })) });
  return <>
    <Paisagem71 S={S} x={x} /><p>{S.intro}</p>
    <Decisoes68 vida={vida} agir={agir} titulo="Antes de cavar" itens={itens} />
    <section className="bloco71"><h3>Quem vai com você</h3><p className="nota">Cabem duas pessoas. {x.eq.length === 2 ? 'A equipe está completa.' : `Falta escolher ${2 - x.eq.length}.`}</p><ul className="linhas70 linhas71">{(['chao', 'des', 'aj'] as const).map(k => {
      const g = nomeDaEquipe71(a, S, k), vai = x.eq.includes(k), [s, e] = k === 'chao' ? ['Trinta anos de terreno', 'Lê o chão mesmo depois da ferramenta rápida'] : k === 'des' ? ['Desenha, fotografa, carrega', 'Rende mais 3 dias de trabalho'] : [S.aj.s, S.aj.e];
      return <li key={k} className="linha70"><div className="linha70__a">{k === 'aj' ? <Cara S={S} k={S.aj.k} g={g} /> : <Retrato especie={undefined} visual={rosto70(`${vida.id}-${k}`, g.genero, paisDaVida(vida))} genero={g.genero} idade={g.idade} semente={`${vida.id}-${k}`} tamanho={44} rotulo={g.nome} />}<span className="linha70__t"><b>{g.nome}</b><small>{s}. {e}.</small></span></div><div className="linha70__acoes"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'equipe', k })} variante={vai ? 'discreto' : undefined}>{vai ? 'Deixar' : 'Levar'} <span className="sr-only">{g.nome}</span></BotaoAcao></div></li>;
    })}</ul></section>
    <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'partir' })} variante="principal">{falta.length ? 'Partir' : `${S.partir}, com ${diasDe71(a, x)} dias`}</BotaoAcao></div>
    <details className="detalhes"><summary>Desistir deste convite</summary><p>O lugar continua lá, e o convite pode voltar.</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'recusar' })} variante="discreto">Devolver o convite</BotaoAcao></details>
  </>;
}

function Quadricula({ q, x, S, sel, tocar }: { q: number; x: Exp71; S: Sitio71; sel: boolean; tocar: () => void }) {
  const f = x.fundo[q], T = S.TERRA, aqui = Object.keys(x.tem).filter(k => S.ACH[k].q === q).sort((m, n) => S.ACH[n].c - S.ACH[m].c)[0], esp = q === S.esp.q && !!x.rep && x.rep !== 'calar', s = sinal71(x, q), m = f * 9;
  return <button type="button" className="quad71" aria-pressed={sel} aria-label={`Quadrícula ${nomeQ71(q)}, ${f === 0 ? 'fechada' : f === 3 ? 'escavada até o fim' : `${f} de 3 camadas`}${aqui ? `, ${S.ACH[aqui].n}` : ''}${s?.algo ? ', há um sinal' : ''}`} onClick={tocar}>
    <svg viewBox="0 0 80 80" aria-hidden="true"><rect width="80" height="80" fill={T[0]} />
      {[0, 1, 2].filter(k => k < f).map(k => { const i = k * 9, j = i + 9; return <g key={k}><path d={`M${i} ${i}H${80 - i}L${80 - j} ${j}H${j}z`} fill="#000" opacity=".34" /><path d={`M${i} ${i}V${80 - i}L${j} ${80 - j}V${j}z`} fill="#000" opacity=".22" /><rect x={j} y={j} width={80 - 2 * j} height={80 - 2 * j} fill={T[k + 1]} /></g>; })}
      {f === 0 && <path d="M12 66l3-9 3 9M58 70l3-8 3 8M34 60l2-6 2 6M64 30l2-6 2 6" stroke={S.mato} strokeWidth="2" fill="none" />}
      {s?.algo && !aqui && !esp && f < 3 && <g fill={f ? '#e8cf9d' : '#5c3d22'} opacity=".85"><circle cx="34" cy="38" r="2.600" /><circle cx="43" cy="34" r="2" /><circle cx="47" cy="44" r="2.800" /><circle cx="37" cy="48" r="1.800" /></g>}
      {(aqui || esp) && <g transform={`translate(${m / 2 + 14} ${m / 2 + 14}) scale(${(52 - m) / 40})`}><Icone71 id={esp ? S.esp.icone : icone71(S, aqui)} est={esp ? 'bom' : x.tem[aqui]} /></g>}</svg><b>{nomeQ71(q)}</b></button>;
}

function Escavar({ vida, agir, x, S }: PS) {
  const [q, setQ] = useState(2);
  const n = Object.keys(x.tem).length, bons = Object.values(x.tem).filter(e => e === 'bom').length, s = sinal71(x, q), fim = terminado71(x, q), acabou = x.dias <= 0 && !x.ev;
  const liga = x.ev === 'liga' ? casaVista71(vida, 'liga') : undefined, d = x.ev === 'esp' ? S.esp : S.meio;
  const item: Decisao68 | undefined = !x.ev ? undefined : liga ? { id: `liga-${x.liga!.id}`, titulo: liga.titulo, sobre: liga.sobre, corpo: <Fala vida={vida} q={liga.q} texto={liga.texto} />, opcoes: liga.ops.map(o => ({ id: String(o.i), rotulo: o.rotulo, efeito: o.ef, acao: A({ acao: 'evento', op: o.i }) })) }
    : { id: `ev-${x.s}-${x.ev}`, titulo: d.t, sobre: d.sobre, corpo: x.ev === 'esp' ? <div className="cena71"><Icone71 id={S.esp.icone} t={72} /><p>{S.esp.corpo}</p></div> : undefined, opcoes: escolhas71(vida).map((o, k) => ({ id: String(k), rotulo: o.e.r, efeito: o.ef, acao: A({ acao: 'evento', op: k }) })) };
  const ferr: [string, 1 | 2 | 3, string][] = [[S.ferr[0], 1, `1 dia; quebra o que é delicado${x.eq.includes('chao') ? '' : ' e apaga o próximo sinal'}`], [S.ferr[1], 2, '2 dias; salva quase tudo, menos o que é fino'], [S.ferr[2], 3, '3 dias; não quebra nada']];
  const comeco = !n && x.fundo.every(f => !f) && !x.msg;
  return <>
    <Placar70 itens={[{ rotulo: 'Dias que restam', valor: String(x.dias), tom: x.dias <= 3 ? 'ruim' : undefined }, { rotulo: n === 1 ? 'Achado' : 'Achados', valor: String(n) }, { rotulo: 'Em bom estado', valor: String(bons) }]} />
    {item && <Decisoes68 vida={vida} agir={agir} titulo={liga ? 'Ligaram de casa' : 'A escavação parou'} itens={[item]} />}
    {!x.ev && <><div className="duas71"><div className="grade71" style={{ background: S.relva }}>{x.fundo.map((_, k) => <Quadricula key={k} q={k} x={x} S={S} sel={q === k} tocar={() => setQ(k)} />)}</div>
      <div>{x.msg ? <p className="aviso70" role="status">{x.msg}</p> : comeco ? <p className="nota">São doze quadrados e três épocas, uma embaixo da outra. Os pontinhos marcam onde o chão mostra alguma coisa.</p> : null}
        {!acabou && <><p className="sinal71" aria-live="polite"><b>{nomeQ71(q)}{fim ? '' : `, camada ${x.fundo[q] + 1} de 3`}</b><small>{fim ? (q === S.esp.q && x.rep ? S.esp.fechada : 'Aqui não há mais nada embaixo.') : s?.t}</small></p>
          {!fim && <ListaDeAcoes68 vida={vida} agir={agir} itens={ferr.map(([r, f, e]) => ({ id: String(f), rotulo: r, sobre: e, acao: A({ acao: 'cavar', q, f }) }))} />}</>}
        {acabou && <p className="fala70">Acabaram os dias. O que ficou lá embaixo continua guardado para outra pessoa.</p>}</div></div>
      <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'fechar' })} variante={acabou ? 'principal' : 'discreto'}>{acabou ? 'Levar tudo para o laboratório' : 'Fechar o terreno agora'}</BotaoAcao></div></>}
  </>;
}

const troca = (l: string[], k: string) => (l.includes(k) ? l.filter(x => x !== k) : [...l, k].slice(-3));
function Achados({ S, x, sel, tocar, estado }: { S: Sitio71; x: Exp71; sel: string[]; tocar: (k: string) => void; estado?: boolean }) {
  return <div className="achs71">{Object.keys(x.tem).map(k => <button type="button" key={k} className="ach71" aria-pressed={sel.includes(k)} onClick={() => tocar(k)}><Icone71 id={icone71(S, k)} est={x.tem[k]} t={44} /><span>{S.ACH[k].n}{estado && <small>{x.tem[k] === 'mal' ? 'Danificado' : 'Inteiro'}</small>}</span></button>)}</div>;
}
function Escritos({ vida, S, x }: { vida: Vida; S: Sitio71; x: Exp71 }) {
  const l = S.PERG.filter(p => x.escrito[p.id]);
  return l.length ? <section className="bloco71"><h3>O que já está escrito</h3><ul className="conclui70">{l.map(p => <li key={p.id}><b>{p.ops.find(o => o[0] === x.escrito[p.id].h)?.[1]}.</b> {dizSitio71(vida, textoNota71(p, x.escrito[p.id]))}</li>)}</ul></section> : null;
}
function Entender({ vida, agir, x, S }: PS) {
  const [h, setH] = useState(''), [pr, setPr] = useState<string[]>([]);
  const p = S.PERG.find(y => !x.escrito[y.id]), n = Object.keys(x.escrito).length, tem = Object.keys(x.tem).length;
  if (!p) return <><Escritos vida={vida} S={S} x={x} /><div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'fechar' })} variante="principal">{pecaDe71(x) ? `Decidir onde fica ${S.ACH[pecaDe71(x)!].art}` : 'Entregar o relatório'}</BotaoAcao></div></>;
  return <>
    <section className="bloco71"><h3>{p.t}</h3><p className="nota">Pergunta {n + 1} de 3. A resposta só vale com achados que a mostrem.</p>
      <div className="hip71" role="group" aria-label="A sua resposta">{p.ops.map(([id, t]) => <button type="button" key={id} aria-pressed={h === id} onClick={() => { setH(id); if (id === 'nao') setPr([]); }}>{t}</button>)}</div>
      {h && h !== 'nao' && (tem ? <><h4>Quais achados mostram isso? Até três.</h4><Achados S={S} x={x} sel={pr} tocar={k => setPr(l => troca(l, k))} estado />{x.eq.includes('aj') && <p className="nota">{S.nomes[S.aj.k][0]}: "{p.dica}"</p>}</> : <p className="nota">Você não trouxe nenhum achado.</p>)}
      {h && <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'escrever', p: p.id, h, pr })} variante="principal">Escrever no relatório</BotaoAcao></div>}</section>
    <Escritos vida={vida} S={S} x={x} />
  </>;
}

function Peca({ vida, agir, x, S }: PS) {
  const [sala, setSala] = useState<string[]>([]), peca = pecaDe71(x);
  if (!peca) return <><p className="fala70">Não há peça para expor. O relatório inteiro coube em quatro páginas, com muito mapa.</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'abrir', sala: [] })} variante="principal">Fechar a expedição</BotaoAcao></>;
  if (!x.dest) return <>
    <div className="cena71"><Icone71 id={icone71(S, peca)} est={x.tem[peca]} t={92} /><div><b>Três pessoas querem {S.ACH[peca].art}</b><p>A peça fica emprestada a quem cuidar dela. Dá tempo de visitar duas pessoas antes da reunião.</p></div></div>
    <ul className="linhas70 linhas71">{Object.keys(S.gente).map(k => { const g = doLugar(S, k), ouvi = x.ouvi.includes(k); return <li key={k} className="linha70"><div className="linha70__a"><Cara S={S} k={k} g={g} /><span className="linha70__t"><b>{g.nome}</b><small>{ouvi ? dizSitio71(vida, S.gente[k][2]) : `${S.gente[k][0]}. ${S.gente[k][1]}.`}</small></span></div>{!ouvi && x.ouvi.length < 2 && <div className="linha70__acoes"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'visitar', k })}>Visitar <span className="sr-only">{g.nome}</span></BotaoAcao></div>}</li>; })}</ul>
    <section className="bloco71"><h3>A sua palavra na reunião</h3><ListaDeAcoes68 vida={vida} agir={agir} itens={destinos71(vida).map(d => ({ id: d.k, rotulo: d.rotulo, sobre: d.ef, acao: A({ acao: 'destino', k: d.k }) }))} /></section></>;
  return <>
    {x.msg && <p className="aviso70" role="status">{x.msg}</p>}
    {x.ouvi.includes(S.rico) && x.dest !== 'rico' && !x.par && <Decisoes68 vida={vida} agir={agir} titulo="Falta uma conversa" itens={[{ id: `par-${S.id}`, titulo: S.par.t, sobre: S.par.sobre, opcoes: [{ id: '0', rotulo: S.par.ops[0], efeito: convence71(x) ? S.par.ops[1] : 'O seu relatório ainda é fraco para isso', acao: A({ acao: 'par', op: 0 }) }, { id: '1', rotulo: S.par.ops[2], efeito: S.par.ops[3], acao: A({ acao: 'par', op: 1 }) }] }]} />}
    <section className="bloco71"><h3>Montar a sala</h3><p className="nota">Escolha até três peças. A sala fica melhor quando elas contam coisas diferentes.</p><Vitrine71 S={S} sala={sala} tem={x.tem} dest={x.dest} /><Achados S={S} x={x} sel={sala} tocar={k => setSala(l => troca(l, k))} />{x.rep && x.rep !== 'calar' && S.esp.naSala && <p className="nota">{S.esp.naSala}</p>}
      <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'abrir', sala })} variante="principal">Abrir a sala ao público</BotaoAcao></div></section></>;
}

function Final({ vida, f }: { vida: Vida; f: FeitaArq71 }) {
  const S = sitio71(f.s); if (!S) return null;
  return <section className="bloco71"><h3>{S.lugar}: a sala aberta</h3>{f.sala.length > 0 && <Vitrine71 S={S} sala={f.sala} tem={f.tem} dest={f.dest} gente={f.conf >= 50 && f.dest !== 'rico'} />}<p>{fimDaFeita71(f)}</p>
    <Placar70 itens={[{ rotulo: 'A história', valor: f.hist >= 55 ? 'bem contada' : f.hist >= 30 ? 'com lacunas' : 'quase vazia' }, { rotulo: S.aqui.charAt(0).toUpperCase() + S.aqui.slice(1), valor: S.conf[f.conf >= 70 ? 0 : f.conf >= 45 ? 1 : 2] }]} />
    <p>{S.depois[f.conf >= 60 ? 0 : 1]}{f.par && f.par !== 'lei' ? ` ${f.par === 'sim' ? S.par.sim : S.par.nao}` : ''}</p>
    <details className="detalhes"><summary>As contas da expedição</summary><table className="conta71"><tbody>{contas71(vida, f).map(c => <tr key={c.rotulo}><th scope="row">{c.rotulo}</th><td>{c.valor < 0 ? '− ' : ''}{dinheiroCheio(Math.abs(c.valor))}</td></tr>)}</tbody></table></details></section>;
}

function Caderno({ vida, x, S }: { vida: Vida; x: Exp71; S: Sitio71 }) {
  const l = Object.keys(x.tem);
  return <><Barranco71 S={S} tem={x.tem} />{l.length ? <ul className="lista71">{l.map(k => <li key={k}><Icone71 id={icone71(S, k)} est={x.tem[k]} t={48} /><div><b>{S.ACH[k].n}</b><small>{nomeQ71(S.ACH[k].q)}. {S.CAMADA[S.ACH[k].c]}</small>{dizSitio71(vida, achadoTxt71(S.ACH[k], x.tem[k]))}</div></li>)}</ul> : <p className="nota">O caderno está em branco.</p>}
    {x.log.length > 0 && <details className="detalhes"><summary>Dia a dia</summary><ul className="conclui70">{x.log.map((t, k) => <li key={k}>{t}</li>)}</ul></details>}</>;
}

function Carreira({ vida, agir }: P) {
  const g = degrauArq71(vida), a = estadoArq71(vida), p = proximoArq71(vida), f = vida.eu.genero === 'feminino' ? 1 : 0;
  const pede = ['Balde, peneira e sol', 'Curso de Arqueologia ou de História', 'Quatro anos de campo', 'Uma expedição que virou sala e um nome respeitado', 'Três expedições que viraram sala'];
  return <><Passos70 passos={DEGRAUS_ARQ71.map(id => { const n = ocupacaoOuNula(id)?.nome[f] ?? id; return n.charAt(0).toUpperCase() + n.slice(1); })} atual={g} />
    {g < 4 && <p>Para o próximo passo: {pede[g + 1].charAt(0).toLowerCase() + pede[g + 1].slice(1)}.{g < 2 ? ' A vaga aparece em Procurar trabalho.' : ''}</p>}
    {p && <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'subir' })} variante="principal">{g === 2 ? 'Aceitar a chefia de uma missão' : 'Aceitar a direção de um museu'}</BotaoAcao>}
    <p className="nota">O seu nome na área: {a.nome >= 65 ? 'convidam você' : a.nome >= 40 ? 'em construção' : 'em baixa'}.</p>
    {a.feitas.length > 0 && <section><h3>Expedições feitas</h3>{[...a.feitas].reverse().map(x => { const S = sitio71(x.s); return S && <details className="detalhes" key={x.s}><summary>{S.lugar}, {anoDe(x.t)}: {x.bem ? 'virou sala, com gente do lugar na abertura' : x.dest === 'rico' ? 'virou processo' : plural(Object.keys(x.tem).length, 'achado', 'achados')}</summary><p>{fimDaFeita71(x)}</p></details>; })}</section>}</>;
}
