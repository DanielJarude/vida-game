/**
 * VIDA 56 · a reitoria na tela (manual, seção 9: o que se faz aparece no desenho). O CAMPUS (um prédio por obra entregue;
 * a faixa da greve e as barracas da ocupação enquanto durarem), o CONSELHO (as três bancadas, com a cor do apoio de cada
 * segmento), a ESCADA dos cargos, a campanha, a MESA do ano e o que o cargo deixa fazer.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { paisDaVida } from '../../motor/mundo/vida';
import {
  CAMPANHA56, NOME_SEGMENTO56, OBRAS56, ORDEM_CARGO56, casoVisivel56, faltaPara56, forcaNaDisputa56, naUniversidade56, nomeCargo56, onde56,
  palavraApoio56, palavraCaixa56, regraDoReitor56, type Cargo56, type Reit56, type Segmento56
} from '../../motor/v56/reitoria/reitoria56';
import './vida56.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const NOME_OBRA: Record<string, string> = Object.fromEntries(OBRAS56.map(o => [o.id, o.nome.replace(/^(Os|As|O|A) /, '')]));
NOME_OBRA.doado = 'prédio doado';
const COR_OBRA: Record<string, string> = { laboratorios: '#5b7c99', biblioteca: '#8a6d4b', restaurante: '#b5693c', moradia: '#7a8f5a', creche: '#c79a3b', hospital: '#b8c4cc', campus: '#6f8f8a', doado: '#8d7a9c' };

/** O campus: a reitoria no meio e um prédio por obra entregue; a faixa da greve e as barracas da ocupação. */
export function Campus56({ obras, greve, ocupada, antigo }: { obras: string[]; greve: boolean; ocupada: boolean; antigo: boolean }) {
  const rotulo = `O campus: o prédio da reitoria${obras.length ? ` e ${obras.length} ${obras.length === 1 ? 'obra entregue' : 'obras entregues'} (${obras.map(o => NOME_OBRA[o] ?? o).join(', ')})` : ', sem obra entregue por você'}${greve ? '; a faixa da greve na fachada' : ''}${ocupada ? '; as barracas da ocupação na porta' : ''}`;
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 150" role="img" aria-label={rotulo} data-obras56={obras.length} data-greve56={greve ? 1 : 0} data-ocupada56={ocupada ? 1 : 0}>
        <rect width="360" height="110" fill={antigo ? '#e9e1cf' : '#dbe9f2'} />
        <rect y="110" width="360" height="40" fill={antigo ? '#b9ae8c' : '#9fbf8f'} />
        <path d="M0 128 H360" stroke="#fff" strokeWidth="6" opacity="0.5" />
        {/* a reitoria */}
        <g>
          <rect x="140" y="52" width="80" height="62" fill="#efe6d4" stroke="#8a7a5c" />
          <path d="M134 52 L180 28 L226 52 Z" fill="#d8cbb0" stroke="#8a7a5c" />
          {[150, 164, 196, 210].map(x => <rect key={x} x={x - 3} y="56" width="6" height="58" fill="#f8f3e8" stroke="#b5a688" strokeWidth="0.6" />)}
          <rect x="172" y="88" width="16" height="26" fill="#6b5a48" />
          <text x="180" y="47" textAnchor="middle" fontSize="7" fill="#5d5140">REITORIA</text>
          {greve && <g><rect x="142" y="62" width="76" height="14" fill="#c62828" /><text x="180" y="72" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">GREVE</text></g>}
        </g>
        {ocupada && [128, 150, 196, 220].map((x, i) => (
          <g key={x}><path d={`M${x} 128 L${x + 9} 114 L${x + 18} 128 Z`} fill={['#ef6c00', '#1565c0', '#2e7d32', '#6a1b9a'][i]} /><path d={`M${x + 9} 114 V128`} stroke="#fff" strokeWidth="0.8" /></g>
        ))}
        {/* as obras: à esquerda e à direita, alternando */}
        {obras.slice(0, 8).map((o, i) => {
          const lado = i % 2 ? 1 : -1;
          const k = Math.floor(i / 2);
          const w = 30; const h = 30 + ((i * 7) % 3) * 8;
          const x = lado < 0 ? 100 - k * 34 : 230 + k * 34;
          return (
            <g key={o} data-obra56={o}>
              <rect x={x} y={114 - h} width={w} height={h} fill={COR_OBRA[o] ?? '#999'} stroke="#555" strokeWidth="0.6" />
              {Array.from({ length: Math.floor(h / 10) }, (_, j) => <rect key={j} x={x + 4} y={114 - h + 4 + j * 10} width={w - 8} height="4" fill="#fff" opacity="0.55" />)}
              {o === 'hospital' && <path d={`M${x + 12} ${114 - h - 9} h6 v-0 M${x + 15} ${114 - h - 12} v6`} stroke="#c62828" strokeWidth="2.2" />}
            </g>
          );
        })}
        {[20, 62, 300, 338].map(x => <g key={x}><rect x={x - 1} y="104" width="2" height="10" fill="#6b5a48" /><circle cx={x} cy="100" r="7" fill={antigo ? '#8a9a6a' : '#5f9a5a'} /></g>)}
      </svg>
      <figcaption>{rotulo}.</figcaption>
    </figure>
  );
}

const corApoio = (n: number) => (n >= 58 ? '#2e7d32' : n >= 42 ? '#c9a227' : '#b03a2e');
/** O conselho universitário: três bancadas (docentes, técnicos, estudantes), do tamanho do peso de cada uma na regra de agora. */
export function Conselho56({ x, peso }: { x: Reit56; peso: Record<Segmento56, number> }) {
  const seg: Segmento56[] = ['doc', 'tec', 'est'];
  const cadeiras = seg.map(s => Math.max(2, Math.round(peso[s] * 20)));
  const rotulo = `O conselho: ${seg.map(s => `${NOME_SEGMENTO56[s]}, ${palavraApoio56(x[s])}`).join('; ')}`;
  let cx0 = 12;
  return (
    <figure className="v56-fig">
      <svg viewBox="0 0 240 96" role="img" aria-label={rotulo} data-doc56={corApoio(x.doc)} data-tec56={corApoio(x.tec)} data-est56={corApoio(x.est)}>
        <rect width="240" height="96" fill="#f4efe6" />
        <rect x="96" y="6" width="48" height="12" rx="2" fill="#6b5a48" /><text x="120" y="15" textAnchor="middle" fontSize="7" fill="#fff">MESA</text>
        {seg.map((s, k) => {
          const n = cadeiras[k]; const cols = Math.ceil(n / 4); const x0 = cx0; cx0 += cols * 12 + 16;
          return (
            <g key={s} data-bancada56={s}>
              {Array.from({ length: n }, (_, i) => <circle key={i} cx={x0 + Math.floor(i / 4) * 12 + 5} cy={32 + (i % 4) * 12} r="4.4" fill={corApoio(x[s])} />)}
              <text x={x0 + cols * 6} y="90" textAnchor="middle" fontSize="7" fill="#333">{s === 'doc' ? 'docentes' : s === 'tec' ? 'técnicos' : 'estudantes'}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

/** A escada dos cargos, com o de agora aceso. */
export function Escada56({ nomes, atual }: { nomes: string[]; atual: number }) {
  const w = 240 / nomes.length;
  return (
    <figure className="v56-fig">
      <svg viewBox="0 0 240 96" role="img" aria-label={`Os cargos: ${nomes.map((n, i) => (i === atual ? `${n} (agora)` : n)).join(', ')}`} data-degrau56={atual}>
        <rect width="240" height="96" fill="#f4efe6" />
        {nomes.map((n, i) => {
          const h = 16 + i * (56 / Math.max(1, nomes.length - 1));
          return (
            <g key={n}>
              <rect x={i * w + 2} y={90 - h} width={w - 4} height={h} rx="2" fill={i === atual ? '#c9a227' : i < atual ? '#9aa5b1' : '#e1e5ea'} />
              <text x={i * w + w / 2} y={86} textAnchor="middle" fontSize="6.5" fill="#222">{n.split(' ')[0]}</text>
              {i === atual && <circle cx={i * w + w / 2} cy={90 - h - 7} r="5" fill="#333" />}
            </g>
          );
        })}
      </svg>
      <figcaption>{cap(nomes[atual])}.</figcaption>
    </figure>
  );
}

export function Reitoria56({ vida, agir }: { vida: Vida; agir: Agir }) {
  if (!naUniversidade56(vida)) return null;
  const e = vida.trabalho.atual!;
  const x: Reit56 | undefined = vida.reit56?.chave === e.tInicio ? vida.reit56 : undefined;
  if (!x) return <section className="v56"><p className="v56-nota">Os cargos da universidade (a chefia do departamento, a direção, a reitoria) aparecem com o ano novo, quando a casa passa a conhecer você.</p></section>;
  const ano = anoDe(vida.t);
  const pais = paisDaVida(vida);
  const regra = regraDoReitor56(pais, ano);
  const casos = x.ano === ano ? x.casos.map(id => ({ id, c: casoVisivel56(vida, id) })).filter(c => c.c) : [];
  const i = ORDEM_CARGO56.indexOf(x.cargo);
  const alvos = (ORDEM_CARGO56.filter(c => c !== 'docente' && (c === 'reitor' || ORDEM_CARGO56.indexOf(c) > i)) as Cargo56[]);
  const emCurso = casos.map(c => c.id);
  return (
    <section className="v56 reit56" aria-label="A universidade por dentro">
      <h3>{onde56(vida, x)}</h3>
      <ul className="v56-medidas">
        <li><b>Docentes:</b> {palavraApoio56(x.doc)}</li>
        <li><b>Técnicos:</b> {palavraApoio56(x.tec)}</li>
        <li><b>Estudantes:</b> {palavraApoio56(x.est)}</li>
        <li><b>Caixa da universidade:</b> {palavraCaixa56(x.caixa)} ({String(x.caixa).replace('.', ',')} {x.caixa === 1 ? 'mês' : 'meses'} de custeio)</li>
        <li><b>Na reitoria:</b> {x.cargo === 'reitor' ? 'você' : `${x.reitor.nome}, até ${x.reitor.ate}`}</li>
      </ul>
      <div className="v56-desenhos">
        <Campus56 obras={x.obras} greve={x.greve === ano || emCurso.includes('r_greve')} ocupada={x.ocupada === ano || emCurso.includes('r_ocupacao')} antigo={ano < 1970} />
        <Conselho56 x={x} peso={regra.peso} />
        <Escada56 nomes={ORDEM_CARGO56.map(c => nomeCargo56(vida, c))} atual={i} />
      </div>
      {x.eleicao && x.eleicao.ano >= ano - 1 && <p className="v56-nota"><b>A última eleição ({x.eleicao.ano}):</b> {x.eleicao.texto}</p>}

      {x.cand ? (
        <>
          <h4>A campanha para {nomeCargo56(vida, x.cand.a)}</h4>
          <p className="v56-nota">A votação é no fim do ano. Hoje a sua força na disputa é {Math.round(forcaNaDisputa56(vida, x, x.cand.a))} de 100 (acima de 55, você entra na frente); {x.rival.nome} também quer o cargo. Cabem três frentes de campanha ({x.cand.campanha.length} {x.cand.campanha.length === 1 ? 'feita' : 'feitas'}).{x.cand.a === 'reitor' ? ` ${regra.texto}` : ''}</p>
          <ul className="v56-lista">
            {CAMPANHA56.map(c => (
              <li key={c.id}>
                <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'reitoria56', acao: 'campanha', id: c.id })}>{c.nome}{x.cand!.campanha.includes(c.id) ? ' (feito)' : ''}</BotaoAcao>
                <small>{c.sobre}</small>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h4>Os cargos</h4>
          <p className="v56-nota">{regra.texto}{regra.desvio >= 0.3 ? ' Nestes anos, é comum o governo não nomear o mais votado.' : ''}</p>
          <ul className="v56-lista">
            {alvos.map(a => {
              const falta = faltaPara56(vida, x, a);
              return (
                <li key={a}>
                  <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'reitoria56', acao: 'candidatar', id: a })}>{a === 'pro_reitor' ? `Procurar ${x.reitor.nome} e pedir a pró-reitoria` : a === 'reitor' && x.cargo === 'reitor' ? 'Disputar a recondução' : `Lançar o nome para ${nomeCargo56(vida, a)}`}</BotaoAcao>
                  <small>{falta.length ? `Falta: ${falta.join('; ')}.` : a === 'pro_reitor' ? 'O convite sai na hora; o cargo dura enquanto durar o mandato de quem convidou.' : 'A votação é no fim do ano; antes dela, a campanha.'}</small>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {x.cargo !== 'docente' && (
        <>
          <h4>A mesa de {ano}</h4>
          {casos.length === 0 && <p className="v56-nota">{x.ano === ano ? 'Os casos do ano estão decididos.' : 'Os casos chegam com o ano novo.'}</p>}
          {casos.map(({ id, c }) => (
            <article key={id} className="v56-caso" data-caso56={id}>
              <h5>{c!.titulo}</h5>
              <p>{c!.texto}</p>
              <ul>
                {c!.opcoes.map(o => (
                  <li key={o.id}>
                    <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'reitoria56', acao: 'caso', id, escolha: o.id })}>{o.nome}</BotaoAcao>
                    <small>{o.sobre}</small>
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <h4>O que o cargo deixa fazer</h4>
          <ul className="v56-lista">
            {OBRAS56.filter(o => !x.obras.includes(o.id) && ORDEM_CARGO56.indexOf(o.minimo) <= i).map(o => (
              <li key={o.id}>
                <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'reitoria56', acao: 'obra', id: o.id })}>Entregar: {o.nome.charAt(0).toLowerCase()}{o.nome.slice(1)} ({o.custo} meses de custeio)</BotaoAcao>
                <small>{o.sobre} Fica no campus para sempre.</small>
              </li>
            ))}
            {i >= 2 && <li><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'reitoria56', acao: 'verba' })}>Ir ao governo buscar verba</BotaoAcao><small>Uma vez por ano. Pode render dois meses de custeio; cansa sempre.</small></li>}
            <li><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'reitoria56', acao: 'renunciar' })}>Deixar o cargo e voltar à sala de aula</BotaoAcao><small>A gratificação sai do salário; a mesa do cargo fecha.</small></li>
          </ul>
        </>
      )}
      {x.livro.length > 0 && (
        <details className="v56-livro">
          <summary>O que passou pela universidade</summary>
          <ul>{x.livro.slice(0, 14).map((l, k) => <li key={k}><b>{l.ano}</b> · {l.texto}</li>)}</ul>
        </details>
      )}
    </section>
  );
}
