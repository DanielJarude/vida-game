/**
 * VIDA 56 · a agência do agente de jogadores na tela (manual, seção 9). A SEDE desenhada cresce com a escada (a sala, o
 * escritório, o andar próprio, a agência internacional), acende uma janela para cada pessoa da equipe enquanto ela
 * trabalha lá, e mostra na parede um retrato por atleta da carteira. Ao lado: o diagnóstico (o que a carteira pede), a
 * conta do ano por partes, e o que dá para fazer pela agência. O plano de cada atleta fica junto do cartão dele.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import { ativos54, empresario54De, limiteDaCarteira54, type Atleta54 } from '../../motor/v54/empresario/empresario54';
import { EQUIPE56, PLANOS56, SEDES56, contaDoAno56, custoAnual56, diagnostico56, faltaParaSede56 } from '../../motor/v56/empresario/agente56';
import { Escada56 } from './Reitoria56';
import './vida56.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const SIGLA: Record<string, string> = { olheiro: 'OLHEIRO', advogado: 'JURÍDICO', assessoria: 'IMPRENSA', parceiro: 'EXTERIOR' };

/** A sede: o tamanho pelo degrau, uma janela acesa por pessoa da equipe, um retrato por atleta. */
export function Sede56({ sede, equipe, atletas, limite, nome }: { sede: number; equipe: string[]; atletas: number; limite: number; nome: string }) {
  const andares = [1, 2, 3, 5][Math.max(0, Math.min(3, sede))];
  const topo = 112 - andares * 18;
  const larg = sede === 0 ? 70 : 120;
  const x0 = 180 - larg / 2;
  const rotulo = `A sede da agência: ${SEDES56[sede].nome}; ${equipe.length ? `na equipe, ${equipe.map(e => SIGLA[e].toLowerCase()).join(', ')}` : 'você trabalha sozinho'}; ${atletas} de ${limite} retratos na parede`;
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg preserveAspectRatio="xMidYMax slice" viewBox="0 0 360 150" role="img" aria-label={rotulo} data-sede56={sede} data-equipe56={equipe.length} data-retratos56={atletas}>
        <rect width="360" height="112" fill="#dfe9ee" />
        <rect y="112" width="360" height="38" fill="#a8a8a8" />
        {/* os vizinhos */}
        <rect x="20" y="70" width="60" height="42" fill="#cfc6b6" /><rect x="290" y="58" width="56" height="54" fill="#c8cfd4" />
        {/* a sede */}
        <rect x={x0} y={topo} width={larg} height={112 - topo} fill={sede >= 2 ? '#eef2f4' : '#efe6d4'} stroke="#4a545c" />
        {Array.from({ length: andares }, (_, a) => Array.from({ length: sede === 0 ? 2 : 4 }, (_, j) => {
          const k = a * 4 + j;
          const quem = a >= 1 || sede === 0 ? equipe[sede === 0 ? j - 1 : k - 4] : undefined;
          const xi = x0 + 10 + j * (sede === 0 ? 28 : 27); const yi = topo + 5 + a * 18;
          if (a === andares - 1 && j === 0 && sede > 0) return null;
          return (
            <g key={`${a}-${j}`}>
              <rect x={xi} y={yi} width="18" height="10" fill={quem ? '#fff2a8' : (a === andares - 1 && j === (sede === 0 ? 0 : 1)) ? '#fff2a8' : '#9fb4c0'} stroke="#4a545c" strokeWidth="0.6" />
              {quem && <text x={xi + 9} y={yi + 7.5} textAnchor="middle" fontSize="3.6" fontWeight="bold" fill="#333">{SIGLA[quem]}</text>}
            </g>
          );
        }))}
        {sede > 0 && <rect x={x0 + 10} y={topo + 3 + (andares - 1) * 18} width="14" height={112 - (topo + 3 + (andares - 1) * 18)} fill="#6d4c41" />}
        <rect x={x0 + (sede === 0 ? 4 : 30)} y={topo - 12} width={sede === 0 ? 62 : 84} height="11" fill="#1b2a38" />
        <text x={180 + (sede === 0 ? 0 : 12)} y={topo - 4} textAnchor="middle" fontSize="6" fontWeight="bold" fill="#fff">{nome.toUpperCase().slice(0, 22)}</text>
        {sede >= 3 && [0, 1, 2].map(k => <g key={k}><path d={`M${x0 + 20 + k * 40} ${topo - 12} V${topo - 30}`} stroke="#555" /><rect x={x0 + 20 + k * 40} y={topo - 30} width="14" height="8" fill={['#2e7d32', '#c62828', '#1565c0'][k]} /></g>)}
        {/* a parede dos retratos, na calçada (o mural da agência) */}
        <rect x="14" y="120" width={Math.max(40, limite * 14 + 8)} height="22" fill="#f4efe6" stroke="#8a6d4b" />
        {Array.from({ length: limite }, (_, k) => (
          <g key={k}>
            <rect x={19 + k * 14} y="124" width="10" height="14" fill={k < atletas ? '#fff' : 'none'} stroke={k < atletas ? '#8a6d4b' : '#c9bfae'} strokeDasharray={k < atletas ? undefined : '2 2'} />
            {k < atletas && <g><circle cx={24 + k * 14} cy="129" r="2.4" fill="#5d4b3c" /><rect x={21 + k * 14} y="132" width="6" height="5" fill={['#c62828', '#1565c0', '#2e7d32', '#212121', '#ef6c00'][k % 5]} /></g>}
          </g>
        ))}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

/** O plano de carreira do atleta para o ano (fica junto do cartão dele). */
export function PlanosDoAtleta56({ vida, agir, a }: { vida: Vida; agir: Agir; a: Atleta54 }) {
  const ano = anoDe(vida.t);
  const feito = a.plano?.ano === ano ? PLANOS56.find(p => p.id === a.plano!.id) : undefined;
  if (feito) return <small className="v56-nota">Plano de {ano}: {feito.nome.toLowerCase()} (aparece no cartão até o fim do ano).</small>;
  return (
    <details className="v56-livro">
      <summary>O plano de carreira para {ano} (um por ano)</summary>
      <ul className="v56-lista">
        {PLANOS56.filter(p => p.desde === undefined || ano >= p.desde).map(p => (
          <li key={p.id}><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'agente56', acao: 'plano', id: a.id, escolha: p.id })}>{p.nome}</BotaoAcao><small>{p.sobre}</small></li>
        ))}
        <li><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'empresario54', acao: 'liberar', id: a.id })}>Liberar da agência</BotaoAcao><small>Sai da carteira e abre vaga. Não volta.</small></li>
      </ul>
    </details>
  );
}

const estruturaDe = (x: NonNullable<ReturnType<typeof empresario54De>>) => x.estrutura ?? { sede: ativos54(x).length <= 6 ? 0 : ativos54(x).length <= 10 ? 1 : 2, equipe: {} as Record<string, number> };

/** VIDA 68: a sede desenhada abre a página da agência (antes, ficava no meio). */
export function SedeDaAgencia68({ vida }: { vida: Vida }) {
  const x = empresario54De(vida);
  if (!x) return null;
  const e = estruturaDe(x);
  return <Sede56 sede={e.sede} equipe={EQUIPE56.filter(m => e.equipe[m.id] !== undefined).map(m => m.id)} atletas={ativos54(x).length} limite={limiteDaCarteira54(x)} nome={x.agencia} />;
}

export function Agencia56({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x = empresario54De(vida);
  if (!x) return null;
  const ano = anoDe(vida.t);
  const e = estruturaDe(x);
  const alertas = diagnostico56(vida, x);
  const conta = contaDoAno56(x, ano - 1);
  const saldo = conta.salarios + conta.vendas + conta.outros - conta.custos;
  const prox = SEDES56[e.sede + 1];
  const falta = prox ? faltaParaSede56(vida, x) : [];
  return (
    <section className="v56 ag56" aria-label="A agência por dentro">
      <h4>A agência por dentro</h4>
      <div className="v56-desenhos">
        <Escada56 nomes={['a sala', 'o escritório', 'o andar próprio', 'internacional']} atual={e.sede} />
      </div>
      <h5>O que a carteira pede agora</h5>
      <ul className="v56-medidas">{alertas.map((a, k) => <li key={k} data-grave56={a.grave ? 1 : 0}>{a.grave ? <b>Atenção: </b> : null}{a.texto}</li>)}</ul>
      <h5>A conta de {ano - 1}</h5>
      <table className="v56-conta">
        <tbody>
          <tr><th scope="row">Comissões sobre salários</th><td>{dinheiro(conta.salarios)}</td></tr>
          <tr><th scope="row">Comissões de vendas</th><td>{dinheiro(conta.vendas)}</td></tr>
          <tr><th scope="row">Outros ganhos (marcas, acordos)</th><td>{dinheiro(conta.outros)}</td></tr>
          <tr><th scope="row">Custos (sede, equipe, viagens, planos)</th><td>− {dinheiro(conta.custos)}</td></tr>
          <tr><th scope="row"><b>O que sobrou</b></th><td><b>{saldo < 0 ? '− ' : ''}{dinheiro(Math.abs(saldo))}</b></td></tr>
        </tbody>
      </table>
      <p className="v56-nota">A sede e a equipe de agora custam {dinheiro(custoAnual56(vida, x))} por ano.</p>
      <h5>A sede e a equipe</h5>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={[
        ...(prox ? [{ id: 'sede', rotulo: `Mudar para ${prox.nome}`, sobre: `${prox.sobre} No desenho: o prédio cresce e a parede ganha mais molduras, para sempre.${falta.length ? ` Falta: ${falta.join('; ')}.` : ''}`, acao: P({ o: 'agente56', acao: 'sede' }) }] : []),
        ...EQUIPE56.filter(m => m.desde === undefined || ano >= m.desde).map(m => (e.equipe[m.id] !== undefined
          ? { id: m.id, rotulo: `Dispensar: ${m.nome.toLowerCase()}`, sobre: `Na agência desde ${e.equipe[m.id]}. ${m.sobre} A janela do setor apaga no desenho.`, acao: P({ o: 'agente56', acao: 'dispensar', id: m.id }) }
          : { id: m.id, rotulo: `Contratar: ${m.nome.toLowerCase()}`, sobre: `${m.sobre} No desenho: uma janela acesa com o nome do setor, enquanto trabalhar lá.`, acao: P({ o: 'agente56', acao: 'contratar', id: m.id }) }))
      ]} />
    </section>
  );
}
