/** VIDA 71 · a tela do serviço na mão: o carro no elevador, as provas, o palpite, a peça, a entrega, e quem volta. */
import { useState, type ReactNode } from 'react';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { disponibilidade } from '../../motor/acoes';
import { podeTentar } from '../../motor/plausibilidade';
import type { Acao } from '../../motor/acoes';
import type { Fam71 } from '../../motor/v71/oficinaBase71';
import { familiaOficina71 } from '../../motor/sistemas/portas71';
import { caso71, chegada71, fim71, oficina71De, passo71, podeRumo71, provaDita71, RUMOS71, servico71, suspeitos71, tituloDoServico71, type Oficina71 as Ofi, type Passo71 } from '../../motor/v71/oficina71';
import { BotaoAcao } from '../comum';
import { IlustracaoVeiculo } from '../ilustracao/veiculos';
import { Decisoes68 } from '../v68/Decisoes68';
import { Partes67, type Parte67 } from '../v67/Partes67';
import { Rosto70 } from '../v70/pecasLar70';
import { A, Pede71, Rosto, type P71 } from './pecasOficina71';
import { Linha71, Viagem71 } from './OficinaEstrada71';
import { ObraEmAndamento71 } from './OficinaObra71';
import type { Oficio71 } from './pecasPalco71';
import { Bloco71, useFoco71, useNoLugar71 } from './pecas71';
import './posses71.css';
import './oficina71.css';

const PORTA: Record<Fam71, [string, string, string]> = {
  carro: ['Os carros difíceis', 'De vez em quando chega um carro que ninguém entende. Você descobre o defeito, escolhe a peça e responde por ela quando o dono voltar.', 'Pegar o primeiro'],
  caminhao: ['As viagens que se contam', 'Entre um frete comum e outro, aparece uma carga com história e prazo. Você escolhe onde parar, onde dormir e o que fazer quando a estrada inventa.', 'Pegar a primeira'],
  onibus: ['A gente da sua linha', 'Quem pega o mesmo ônibus todo dia acaba virando gente conhecida. E toda viagem tem alguma coisa no caminho.', 'Começar a reparar'],
  marceneiro: ['As encomendas', 'Um móvel começa numa visita. Você olha a casa, dá o preço e o prazo, e a madeira dá a opinião dela.', 'Visitar o primeiro cliente'],
  pedreiro: ['As obras', 'Uma obra começa numa visita. Você olha a casa, dá o preço e o prazo, e a parede conta o resto quando abre.', 'Visitar a primeira obra'],
  eletricista: ['Os chamados', 'Você visita, acha por onde a luz foge, dá o preço e o prazo. O que está dentro da parede aparece depois.', 'Atender o primeiro'],
  encanador: ['Os chamados', 'Você visita, segue a água, dá o preço e o prazo. O que está dentro da parede aparece depois.', 'Atender o primeiro']
};
const ESPERA: Record<Fam71, string> = { carro: 'A oficina espera você', caminhao: 'No posto da reta', onibus: 'Na garagem', marceneiro: 'Na marcenaria', pedreiro: 'Fora da obra', eletricista: 'Entre um chamado e outro', encanador: 'Entre um chamado e outro' };
const NADA: Record<Fam71, string> = { carro: 'Este ano, só revisão e troca de óleo.', caminhao: 'Este ano, só frete comum.', onibus: 'Este ano, só rostos novos.', marceneiro: 'Este ano, só conserto de gaveta.', pedreiro: 'Este ano, só reboco e remendo.', eletricista: 'Este ano, só tomada e lâmpada.', encanador: 'Este ano, só torneira pingando.' };

type Extra = Parte67<Oficio71>;
const PARTE: Record<Fam71, [rotulo: string, oque: string]> = { carro: ['Os carros', 'O que está no elevador'], caminhao: ['As viagens', 'A carga e o caminho'], onibus: ['Os passageiros', 'Quem subiu este ano'], marceneiro: ['As encomendas', 'A visita, o preço e a peça'], pedreiro: ['As obras', 'A visita, o preço e a obra'], eletricista: ['Os chamados', 'A visita, o preço e o conserto'], encanador: ['Os chamados', 'A visita, o preço e o conserto'] };

/** No Trabalho, o serviço é a primeira parte; o caso da estrada à espera abre a dele. */
export function Oficina71({ vida, agir, extras = [] }: P71 & { extras?: Extra[] }) {
  const f = familiaOficina71(vida) ?? 'carro', ver = (): ReactNode => <Servicos vida={vida} agir={agir} />;
  if (!extras.length) return ver();
  const espera = extras.some(x => x.id === 'estrada' && x.conta) && !caso71(vida) ? 'estrada' as const : 'servico' as const;
  return <Partes67<Extra['id'] | 'servico'> chave="ofi71" rotulo="Partes do seu trabalho" padrao={espera} nivel={3} partes={[{ id: 'servico', rotulo: PARTE[f][0], oque: PARTE[f][1], ver }, ...extras]} />;
}

function Servicos({ vida, agir }: P71) {
  const o = oficina71De(vida), foco = useFoco71();
  if (!o) { const [t, x, b] = PORTA[familiaOficina71(vida) ?? 'carro']; return <Bloco71 titulo={t}><p>{x}</p>
    <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'comecar' })} variante="principal">{b}</BotaoAcao></Bloco71>; }
  const tem = o.serv ?? o.via ?? o.obra ?? o.bus;
  return <div className="ofi71" ref={foco.ref} onClickCapture={foco.onClickCapture}>
    <Caso vida={vida} agir={agir} o={o} />
    {o.serv && <Servico key={o.serv.id} vida={vida} agir={agir} o={o} />}
    {o.via && <Viagem71 key={o.via.id} vida={vida} agir={agir} o={o} />}
    {o.bus && <Linha71 key={o.ano} vida={vida} agir={agir} o={o} />}
    {o.obra && <ObraEmAndamento71 key={o.obra.id} vida={vida} agir={agir} o={o} />}
    {!tem && !caso71(vida) && <p className="nota">{NADA[o.fam]}</p>}
    <Rumo vida={vida} agir={agir} o={o} />
    <Propria vida={vida} agir={agir} o={o} />
    <Livro o={o} />
  </div>;
}

const Decide = ({ vida, agir, p, acao, titulo }: P71 & { p: Passo71; acao: 'caso'; titulo: string }) => <Decisoes68 vida={vida} agir={agir} titulo={titulo} itens={[{
  id: p.chave, titulo: p.titulo, corpo: <div className="quem71">{p.q ? <Rosto70 vida={vida} p={p.q} t={56} /> : p.g ? <Rosto vida={vida} g={p.g} /> : null}<p>{p.texto}</p></div>,
  opcoes: p.ops.map(x => ({ id: String(x.i), rotulo: x.rotulo, efeito: x.ef, acao: A({ acao, n: x.i }) }))
}]} />;
function Caso({ vida, agir, o }: P71 & { o: Ofi }) {
  const p = caso71(vida), [era, setEra] = useState(p); if (p && p.chave !== era?.chave) setEra(p);
  // Depois da resposta, o cartão fica com o resultado até o ano virar.
  return p || era ? <Decide vida={vida} agir={agir} p={(p ?? era)!} acao="caso" titulo={ESPERA[o.fam]} /> : null;
}

const Horas = ({ h, total }: { h: number; total: number }) => <span className="horas71" role="img" aria-label={`${Math.max(0, h)} horas para descobrir`}>{Array.from({ length: Math.max(total, h) }, (_, k) => <i key={k} className={k < h ? 'on' : ''} />)}<b>{Math.max(0, h)} h</b></span>;

function Elevador({ o, vida }: { o: Ofi; vida: Vida }) {
  const d = servico71(o)!, s = o.serv!, fora = s.et === 'fim';
  return <div className={`elevador71${fora ? ' elevador71--fora' : ''}`}>
    <svg viewBox="0 0 360 170" aria-hidden="true"><rect width="360" height="170" className="ofi-parede71" /><rect y="132" width="360" height="38" className="ofi-chao71" />
      <rect x="14" y="16" width="86" height="54" rx="4" fill="#a8845a" /><g stroke="#4a4f55" strokeWidth="3" strokeLinecap="round" fill="none"><path d="M26 28v28M38 26v20M50 28v32M62 26v16M74 28v26M86 26v20" /></g>
      <rect x="300" y="78" width="46" height="54" rx="3" fill="#b4483c" /><path d="M300 92h46M300 106h46M300 120h46" stroke="#6e261f" strokeWidth="2" />
      {!fora && <g fill="#c9a03a"><rect x="112" y="26" width="8" height="108" /><rect x="246" y="26" width="8" height="108" /><rect x="106" y="98" width="154" height="6" rx="2" /><rect x="104" y="130" width="24" height="6" /><rect x="238" y="130" width="24" height="6" /></g>}
    </svg>
    <IlustracaoVeiculo forma={d.forma} cor={d.cor} largura={178} semente={`${vida.id}-${s.id}`} estado={fora ? 88 : 55} rotulo={fora ? 'O carro pronto, no chão' : 'O carro no elevador'} />
  </div>;
}

function Servico({ vida, agir, o }: P71 & { o: Ofi }) {
  const s = o.serv!, d = servico71(o)!, c = chegada71(vida)!, p = passo71(vida), { agirAqui, texto } = useNoLugar71(agir), [sel, setSel] = useState<number>(), [total] = useState(s.h);
  const vale = sel !== undefined && !s.x.includes(sel) ? sel : undefined;
  return <section className="bloco71 topo71"><h3 tabIndex={-1}><span>{c.t}</span></h3>
    <div className="duas71 duas71--ofi"><div>
      <Elevador o={o} vida={vida} />
      <div className="quem71"><Rosto vida={vida} g={s.g} /><p><b>{c.quem}</b><br />{s.et === 'prova' ? c.chega : s.et === 'fim' ? 'Já foi embora, dirigindo.' : 'Espera perto da porta, de olho no carro.'}{s.et === 'prova' && c.indicou && <small>{c.indicou}</small>}</p></div>
      {s.et === 'prova' && <p className="fala71">“{c.fala}”</p>}
    </div><div>
      {s.et === 'prova' && <>
        <h4 className="linha-horas71">Descubra o defeito <Horas h={s.h} total={total} /></h4>
        {s.feitos.length > 0 && <ul className="pistas71 pistas71--ofi">{s.feitos.map(n => <li key={n}><b>{d.provas[n][0]}</b>{provaDita71(vida, s, n)}</li>)}</ul>}
        {texto && s.x.length > 0 && <p className="vered71 vered71--ruim" role="status">{texto}</p>}
        <div className="provas71">{d.provas.map(([nome, h], n) => s.feitos.includes(n) ? null : <BotaoAcao key={n} vida={vida} agir={agirAqui} acao={A({ acao: 'prova', n })}><b>{nome}</b><small>Gasta {h} h</small></BotaoAcao>)}</div>
        <h4>O que é?</h4>
        <div className="sus71" role="group" aria-label="Suspeitos">{suspeitos71(s).map(n => <button type="button" key={n} aria-pressed={vale === n} disabled={s.x.includes(n)} onClick={() => setSel(n)}>{d.sus[n]}{s.x.includes(n) && <small>Não era</small>}</button>)}</div>
        {vale !== undefined ? <div className="segue71"><BotaoAcao vida={vida} agir={agirAqui} acao={A({ acao: 'palpite', n: vale })} variante="principal">Consertar isto</BotaoAcao></div>
          : <p className="nota">Escolha um suspeito. Errar gasta duas horas e a paciência de {s.g.nome}. Acertar com tempo de sobra conta a seu favor.</p>}
      </>}
      {p && texto && <p role="status">{texto}</p>}
      {p && <Pede71 key={p.chave} vida={vida} agir={agirAqui} p={p} acao="op" titulo={s.et === 'peca' ? 'O conserto' : 'A entrega'} />}
      {s.et === 'fim' && <><ul className="pistas71 pistas71--ofi">{fim71(vida).map((x, k) => <li key={k}>{x}</li>)}</ul><p className="nota">Se aguentar, {s.g.nome} volta com outra história. Se não aguentar, volta antes.</p></>}
    </div></div>
  </section>;
}

function Rumo({ vida, agir, o }: P71 & { o: Ofi }) {
  const l = RUMOS71(vida); if (!l.length) return null;
  const a = l.find(x => x.id === o.rumo), v = podeRumo71(vida, o), pode = podeTentar(v), livre = !caso71(vida) && !(o.serv ?? o.via ?? o.obra ?? o.bus); // com serviço na mão, o rumo espera fechado
  return <details className="detalhes abre71" open={pode && !a && livre}><summary>O seu rumo{a ? `: ${a.nome.toLowerCase()}` : pode ? ': já dá para escolher' : ''}</summary>
    {a && <p>{a.oque}</p>}
    {pode ? <><p>{a ? 'Se quiser mudar, o que chega muda também.' : 'Já dá para escolher no que ser bom. Isso muda o que chega.'}</p><div className="opcoes68">{l.filter(x => x.id !== o.rumo).map(x => <BotaoAcao key={x.id} vida={vida} agir={agir} acao={A({ acao: 'rumo', r: x.id })}><b>{x.nome}</b><small>{x.oque}</small></BotaoAcao>)}</div></> : <p className="nota">{a ? '' : `${l.map(x => x.nome).join(', ')}. `}{v.motivo}</p>}
  </details>;
}
/** Abrir a própria: o "Negócio próprio" de sempre, com o que ele pede. */
const PROPRIA: Partial<Record<Fam71, [de: string, negocio: string, nome: string]>> = { carro: ['mecanico', 'oficina', 'a sua oficina'], marceneiro: ['marceneiro', 'marcenaria', 'a sua marcenaria'], pedreiro: ['pedreiro', 'empreiteira', 'a sua empreiteira'] };
function Propria({ vida, agir, o }: P71 & { o: Ofi }) {
  const p = PROPRIA[o.fam]; if (!p || vida.trabalho.atual?.ocupacaoId !== p[0] || (vida.caminhos.negocio && vida.caminhos.negocio.estado !== 'fechado')) return null;
  const a = { tipo: 'abrir_negocio', negocio: p[1] } as Acao, v = disponibilidade(vida, a);
  return <details className="detalhes abre71"><summary>Abrir {p[2]}</summary><p>O lucro passa a ser seu, e o aluguel também. Os serviços continuam chegando.</p>{v.motivo && <p className="nota">{v.motivo}</p>}
    {podeTentar(v) && <BotaoAcao vida={vida} agir={agir} acao={a}>Pensar em abrir</BotaoAcao>}</details>;
}
function Livro({ o }: { o: Ofi }) {
  const l = o.livro.filter(x => x.id !== (o.serv ?? o.via ?? o.obra)?.id); if (!l.length) return null;
  return <details className="detalhes abre71"><summary>Quem já passou por aqui ({l.length})</summary><ul className="pistas71">{[...l].reverse().map(x => { const volta = o.voltas.some(y => y.id === x.id) || o.caso?.volta?.id === x.id; return <li key={x.id}>{anoDe(x.t)}: {x.g}, {titulo(x.id)}{x.ok === undefined ? ' Outra pessoa terminou.' : volta || o.fam === 'onibus' || o.fam === 'caminhao' ? '' : x.ok ? ' Aguentou.' : ' Precisou voltar.'}</li>; })}</ul></details>;
}
const titulo = (id: string) => `“${(tituloDoServico71(id)).toLowerCase()}”.`;
