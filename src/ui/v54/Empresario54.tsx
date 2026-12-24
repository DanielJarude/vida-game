/**
 * VIDA 54 · o empresário de atletas na tela (manual, seção 9): a CARTEIRA como um quadro de cartões (a silhueta com a
 * camisa do clube, a força e o potencial em barras, o contrato, a confiança), a NEGOCIAÇÃO como uma mesa com os dois
 * lados (o clube de um lado, você e o atleta do outro, os números em cima) e a mesa dos casos do ano. Quem ainda não é
 * empresário, mas tem o perfil, vê a porta: abrir a agência.
 */
import type { Acao } from '../../motor/acoes';
import { Aporte59 } from '../v59/Familia59';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { portasDeOutroRumo66 } from '../../motor/v66/rumo66';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import {
  NOME_DIVISAO54, ativos54, casoEmp54, chanceDePedir54, empresario54De, idadeAtleta54, licenciado54, limiteDaCarteira54, passe54, perfil54, regime54, rendaDoAno54, tetoComissao54,
  type Atleta54, type Emp54, type Neg54
} from '../../motor/v54/empresario/empresario54';
import { Agencia56, PlanosDoAtleta56, SedeDaAgencia68 } from '../v56/Agencia56';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import './vida54.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

const CORES = ['#c62828', '#1565c0', '#2e7d32', '#212121', '#6a1b9a', '#ef6c00', '#00838f', '#f9a825'];
const corDoClube = (nome?: string) => { if (!nome) return '#9e9e9e'; let h = 0; for (const ch of nome) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return CORES[h % CORES.length]; };
const palavraConf = (c: number) => (c >= 75 ? 'confia muito' : c >= 50 ? 'confia' : c >= 30 ? 'desconfiado' : 'quase indo embora');

/** O cartão de um atleta: a silhueta com a camisa do clube, as barras de força (cheia) e potencial (contorno). */
export function Cartao54({ vida, a }: { vida: Vida; a: Atleta54 }) {
  const ano = anoDe(vida.t);
  const i = idadeAtleta54(vida, a);
  const cor = corDoClube(a.clube);
  const fim = a.clube && a.ate <= ano;
  // VIDA 56: o que está acontecendo com ele (até o ano) e o plano que você escolheu para este ano aparecem no cartão.
  const estado = a.estado && ano <= a.estado.ate ? a.estado.tipo : undefined;
  const plano = a.plano?.ano === ano ? a.plano.id : undefined;
  const NOME_ESTADO = { lesao: 'MACHUCADO', suspenso: 'SUSPENSO', emprestado: 'EMPRESTADO', selecao: 'SELEÇÃO', encostado: 'SEM JOGAR', vitrine: 'NA VITRINE' } as const;
  const COR_ESTADO = { lesao: '#c62828', suspenso: '#424242', emprestado: '#1565c0', selecao: '#f9a825', encostado: '#757575', vitrine: '#2e7d32' } as const;
  const rotulo = `${a.nome}, ${i} anos, ${a.pos}, ${a.clube ? `${a.clube} (${NOME_DIVISAO54(vida, a.nivel, a.pais)})` : 'sem clube'}, força ${a.forca} de potencial ${a.pot}, ${palavraConf(a.confianca)}${estado ? `, ${NOME_ESTADO[estado].toLowerCase()}` : ''}${plano ? `, com plano para este ano` : ''}${a.patrocinio ? ', com contrato de material esportivo' : ''}${a.fundo ? ', com um fundo dono de parte dos direitos' : ''}`;
  return (
    <article className="emp54-cartao" data-atleta54={a.id} data-forca54={a.forca} data-clube54={a.clube ?? ''} data-estado56={estado ?? ''} data-plano56={plano ?? ''}>
      <svg viewBox="0 0 80 96" role="img" aria-label={rotulo}>
        <rect width="80" height="96" rx="6" fill="#f3efe6" />
        <circle cx="40" cy="22" r="11" fill="#5d4b3c" />
        {a.genero === 'feminino' && <path d="M29 22 Q28 36 33 38 L33 26 Z M51 22 Q52 36 47 38 L47 26 Z" fill="#3e2f23" />}
        <path d={`M18 58 Q18 38 40 36 Q62 38 62 58 L62 70 L18 70 Z`} fill={cor} />
        <text x="40" y="60" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="bold">{(a.pos[0] ?? '').toUpperCase()}</text>
        <rect x="8" y="76" width="64" height="5" rx="2" fill="#ddd" />
        <rect x="8" y="76" width={64 * a.pot / 100} height="5" rx="2" fill="none" stroke="#888" strokeWidth="0.8" />
        <rect x="8" y="76" width={64 * a.forca / 100} height="5" rx="2" fill="#c9a227" />
        <rect x="8" y="85" width="64" height="4" rx="2" fill="#eee" />
        <rect x="8" y="85" width={64 * a.confianca / 100} height="4" rx="2" fill={a.confianca >= 50 ? '#2e7d32' : a.confianca >= 30 ? '#ef6c00' : '#c62828'} />
        {!a.clube && !estado && <text x="40" y="12" textAnchor="middle" fontSize="7" fill="#c62828">SEM CLUBE</text>}
        {estado && <g><rect x="0" y="0" width="80" height="11" rx="5" fill={COR_ESTADO[estado]} /><text x="40" y="8" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill={estado === 'selecao' ? '#222' : '#fff'}>{NOME_ESTADO[estado]}</text></g>}
        {estado === 'lesao' && <path d="M52 62 h10 v8 h-10 Z M54 62 v8 M58 62 v8" fill="#fff" stroke="#c62828" strokeWidth="1" />}
        {plano && <g><circle cx="68" cy="22" r="7" fill="#fff" stroke="#2e7d32" strokeWidth="1.5" /><path d="M64.5 22 l2.5 2.5 l4.5 -5" stroke="#2e7d32" strokeWidth="1.6" fill="none" /></g>}
        {a.patrocinio ? <rect x="10" y="64" width="12" height="4" fill="#fff" opacity="0.9" /> : null}
        {a.fundo ? <text x="12" y="24" fontSize="9" fontWeight="bold" fill="#6a1b9a">%</text> : null}
      </svg>
      <div>
        <b>{a.nome}</b>
        <small>{i} anos · {a.pos} · força {a.forca} (pode chegar a {a.pot})</small>
        <small>{a.clube ? `${a.clube}, ${NOME_DIVISAO54(vida, a.nivel, a.pais)}` : 'Sem clube'}{a.clube ? ` · ${dinheiro(a.salario)}/mês · contrato até ${a.ate}${fim ? ' (acabando)' : ''}` : ''}</small>
        <small>{palavraConf(a.confianca)} · comissão {Math.round(a.comissao * 100)}%</small>
      </div>
    </article>
  );
}

/** A negociação como uma mesa: o clube de um lado, você e o atleta do outro, os números em cima. */
export function MesaNeg54({ n, a }: { n: Neg54; a: Atleta54 }) {
  const cor = corDoClube(n.clube);
  const rotulo = `${n.clube} de um lado; você e ${a.nome} do outro: ${n.taxa ? `${dinheiro(n.taxa)} pela venda, ` : ''}${dinheiro(n.salario)} por mês, ${n.anos} ${n.anos === 1 ? 'ano' : 'anos'}`;
  return (
    <svg viewBox="0 0 220 90" role="img" aria-label={rotulo} className="emp54-mesa" data-neg54={n.tipo}>
      <rect width="220" height="90" fill="#efe7d8" rx="6" />
      <rect x="40" y="52" width="140" height="14" rx="3" fill="#8a6a4a" />
      <circle cx="22" cy="42" r="12" fill={cor} /><text x="22" y="46" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="bold">{n.clube.replace(/^um clube d[aeo]s? /, '')[0]}</text>
      <circle cx="186" cy="40" r="8" fill="#5d4b3c" /><rect x="178" y="48" width="16" height="16" rx="3" fill="#37474f" />
      <circle cx="204" cy="42" r="7" fill="#5d4b3c" /><rect x="197" y="49" width="14" height="15" rx="3" fill={corDoClube(a.clube)} />
      <rect x="46" y="6" width="128" height="38" rx="4" fill="#fff" stroke="#c9a227" />
      {n.taxa > 0 && <text x="110" y="20" textAnchor="middle" fontSize="7.5">venda: {dinheiro(n.taxa)}</text>}
      <text x="110" y={n.taxa > 0 ? 33 : 28} textAnchor="middle" fontSize="7.5">{dinheiro(n.salario)}/mês · {n.anos} {n.anos === 1 ? 'ano' : 'anos'}</text>
      <rect x="96" y="54" width="28" height="9" fill="#f5f5f5" /><line x1="100" y1="58" x2="120" y2="58" stroke="#999" />
    </svg>
  );
}

const TIPO_NEG: Record<Neg54['tipo'], string> = { renovacao: 'Renovação', venda: 'Proposta de compra', fora: 'Proposta do exterior' };

/** VIDA 66: a porta mora em Procurar trabalho · Negócio próprio (antes, aparecia no meio de qualquer carreira). */
export function Porta54({ vida, agir }: { vida: Vida; agir: Agir }) {
  if (idade(vida) < 21 || empresario54De(vida) || !portasDeOutroRumo66(vida) || perfil54(vida)) return null;
  return (
    <section className="emp54" aria-label="A agência de atletas">
      <h4>Abrir uma agência de atletas</h4>
      <p className="emp54-nota">Os contatos no futebol abrem esta porta: cuidar da carreira de atletas, negociar contratos e vendas. {regime54(vida.t).texto}</p>
      <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'empresario54', acao: 'abrir' })}>Abrir a agência (deixa o trabalho de agora)</BotaoAcao>
    </section>
  );
}

export function Empresario54({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x: Emp54 | undefined = empresario54De(vida);
  if (!x) return null;
  const ano = anoDe(vida.t);
  const atl = ativos54(x);
  const reg = regime54(vida.t);
  const casos = x.casos.map(id => ({ id, c: casoEmp54(vida, id) })).filter(c => c.c);
  const lic = licenciado54(vida, x);
  const conf = (a: Atleta54) => palavraConf(a.confianca);
  const decisoes: Decisao68[] = [
    ...x.negs.map((n): Decisao68 => {
      const a = x.carteira.find(y => y.id === n.atleta)!;
      const neg = (escolha: string) => P({ o: 'empresario54', acao: 'neg', id: n.id, escolha });
      return {
        id: n.id, dados: { 'data-negid54': n.id }, titulo: n.tipo === 'renovacao' ? `${n.clube} quer renovar com ${a.nome}` : `${n.clube.replace(/^um /, 'Um ')} quer ${a.nome}`,
        sobre: `${TIPO_NEG[n.tipo]}${n.pais && !n.clube.startsWith('um clube') ? ` · ${n.pais}` : ''}`,
        corpo: (
          <div className="mesa68">
            <MesaNeg54 n={n} a={a} />
            <dl className="muda68">
              {n.taxa > 0 && <div><dt>Venda</dt><dd>{dinheiro(n.taxa)}</dd></div>}
              <div><dt>Salário</dt><dd>{a.clube && <s>{dinheiro(a.salario)} → </s>}{dinheiro(n.salario)} por mês</dd></div>
              <div><dt>Contrato</dt><dd>{a.clube && <s>até {a.ate} → </s>}{n.anos} {n.anos === 1 ? 'ano' : 'anos'}</dd></div>
            </dl>
          </div>
        ),
        opcoes: [
          { id: 'aceitar', rotulo: 'Fechar', efeito: n.tipo === 'renovacao' ? 'Ele fica, com o contrato novo' : 'Ele muda de clube', acao: neg('aceitar') },
          { id: 'pedir', rotulo: 'Pedir mais', efeito: `${Math.round(chanceDePedir54(x, a) * 100)}% de o outro lado subir; senão, ele sai da mesa`, acao: neg('pedir') },
          ...(n.tipo === 'renovacao' ? [{ id: 'mercado', rotulo: 'Não renovar', efeito: 'Ir ao mercado livre', acao: neg('mercado') }] : []),
          { id: 'recusar', rotulo: 'Recusar', efeito: `Hoje ele ${conf(a)}`, acao: neg('recusar') }
        ]
      };
    }),
    ...casos.map(({ id, c }): Decisao68 => ({
      id: `caso:${id}`, dados: { 'data-casoemp54': id }, titulo: c!.titulo, sobre: c!.atleta.nome, corpo: <p>{c!.texto}</p>,
      opcoes: c!.caso.opcoes.map(o => ({ id: o.id, rotulo: o.nome, efeito: o.sobre, acao: P({ o: 'empresario54', acao: 'caso', id, escolha: o.id }) }))
    }))
  ];
  return (
    <section className="emp54" aria-label={`A ${x.agencia}`}>
      <div className="sede68">
        <SedeDaAgencia68 vida={vida} />
        <div className="sede68__texto">
          <h3>{x.agencia}</h3>
          <p>{reg.texto}{passe54(vida) ? ' Antes da Lei Pelé (março de 2001), o passe é do clube.' : ''}{reg.tipo === 'fifa23' ? ` Teto da comissão pelo atleta: ${Math.round(tetoComissao54(vida, 0) * 100)}% (ou 3% acima de 200 mil dólares por ano).` : ''}</p>
          <dl className="fatos68">
            <div><dt>Atletas</dt><dd>{atl.length} de {limiteDaCarteira54(x)}</dd></div>
            <div><dt>Nome no mercado</dt><dd>{x.rep >= 70 ? 'forte' : x.rep >= 45 ? 'conhecido' : 'pequeno'}</dd></div>
            <div><dt>Ganhou em {ano - 1}</dt><dd>{dinheiro(rendaDoAno54(x, ano - 1))}</dd></div>
          </dl>
        </div>
        {!lic && (
          <div className="aviso68">
            <p><b>Falta a licença.</b> Sem ela, as vendas passam por um advogado e a sua parte cai pela metade.</p>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'empresario54', acao: 'prova' })} ocultarImpossivel ocultarBloqueado>Fazer a prova da FIFA</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'empresario54', acao: 'registrar' })} ocultarBloqueado>Registrar-se como intermediário</BotaoAcao>
          </div>
        )}
      </div>
      <Decisoes68 vida={vida} agir={agir} itens={decisoes} />
      <h4>A sua carteira</h4>
      <div className="emp54-quadro">{atl.map(a => (
        <div key={a.id} className="emp54-celula">
          <Cartao54 vida={vida} a={a} />
          <div className="emp54-botoes">
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'empresario54', acao: 'cuidar', id: a.id })} ocultarBloqueado>Ir ver</BotaoAcao>
          </div>
          <PlanosDoAtleta56 vida={vida} agir={agir} a={a} />
        </div>
      ))}</div>
      <h4>Chegar gente nova</h4>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={[
        { id: 'captar', rotulo: 'Rodar a base e a várzea', sobre: 'Atrás de um garoto', acao: P({ o: 'empresario54', acao: 'captar' }) },
        { id: 'captarF', rotulo: 'Rodar o futebol feminino', sobre: 'Atrás de uma atleta', acao: P({ o: 'agente56', acao: 'captarF' }), ocultarImpossivel: true }
      ]} />
      <Aporte59 vida={vida} agir={agir} />
      <Agencia56 vida={vida} agir={agir} />
      {x.livro.length > 0 && (
        <details className="ainda68"><summary>O que passou pela agência</summary><ul className="falta68">{x.livro.slice(0, 14).map((l, i) => <li key={i}><b>{l.ano}</b><small>{l.texto}</small></li>)}</ul></details>
      )}
    </section>
  );
}
