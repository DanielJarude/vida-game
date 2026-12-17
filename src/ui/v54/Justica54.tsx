/**
 * VIDA 54 · a Justiça na tela (manual, seção 9: o que se faz aparece no desenho). A PILHA do gabinete (pastas de papel
 * até 2011, a tela do processo eletrônico depois: cresce com o que entra, cai com o mutirão e com a conciliação), a
 * ESCADA da carreira (o degrau de agora, a entrância), o JÚRI (os sete jurados do último júri, com os votos e onde a
 * leitura parou) e a MESA (os casos do ano, cada saída dizendo o que pesa).
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import {
  MERECIMENTO_MIN54, NOME_CARREIRA54, carreiraJus54, casoVisivel54, degrauAtual54, degraus54, eletronico54, onde54, type Juri54, type Jus54
} from '../../motor/v54/justica/justica54';
import { foraDoBrasil54 } from '../../motor/v54/justica/justica54';
import './vida54.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

const palavraPilha = (n: number) => (n < 400 ? 'em dia' : n < 1000 ? 'sob controle' : n < 2000 ? 'pesada' : 'fora de controle');
const palavraNome = (n: number) => (n >= 80 ? 'muito bem visto' : n >= 65 ? 'bem visto' : n >= 45 ? 'sem destaque' : n >= 30 ? 'malvisto' : 'na mira da corregedoria');

/** A pilha do gabinete: uma pasta por ~100 processos (até 24), ou a tela com o contador. */
export function Pilha54({ pilha, ano }: { pilha: number; ano: number }) {
  const tela = eletronico54(ano);
  const pastas = Math.min(24, Math.max(0, Math.round(pilha / 100)));
  const colunas = [0, 1, 2, 3].map(i => Math.ceil(Math.max(0, pastas - i) / 4));
  const rotulo = `${pilha} processos na pilha (${palavraPilha(pilha)}), ${tela ? 'no processo eletrônico' : 'em papel'}`;
  return (
    <figure className="jus54-fig">
      <svg viewBox="0 0 200 120" role="img" aria-label={rotulo} data-pilha54={pastas} data-tela54={tela ? 1 : 0}>
        <rect x="0" y="96" width="200" height="24" fill="#8a6a4a" />
        <rect x="10" y="90" width="180" height="8" rx="2" fill="#a47c55" />
        {tela ? (
          <g>
            <rect x="62" y="22" width="76" height="52" rx="4" fill="#2b2f36" />
            <rect x="66" y="26" width="68" height="44" fill={pilha > 2000 ? '#5a2a2a' : pilha > 1000 ? '#4d4a2a' : '#1f3b4d'} />
            <text x="100" y="46" textAnchor="middle" fontSize="13" fill="#fff" fontWeight="bold">{pilha}</text>
            <text x="100" y="60" textAnchor="middle" fontSize="7" fill="#cfd8dc">conclusos</text>
            <rect x="94" y="74" width="12" height="10" fill="#2b2f36" /><rect x="82" y="84" width="36" height="5" rx="2" fill="#2b2f36" />
            {pilha > 1500 && <g><rect x="150" y="70" width="26" height="20" fill="#e8d9a8" /><rect x="152" y="66" width="26" height="4" fill="#d9c58a" /></g>}
          </g>
        ) : (
          colunas.map((n, c) => (
            <g key={c}>
              {Array.from({ length: n }, (_, i) => (
                <rect key={i} x={30 + c * 38} y={84 - i * 10} width="32" height="9" rx="1" fill={i % 2 ? '#e8d9a8' : '#d9c58a'} stroke="#b59a5a" strokeWidth="0.6" />
              ))}
            </g>
          ))
        )}
        {pastas === 0 && !tela && <text x="100" y="70" textAnchor="middle" fontSize="9" fill="#5a5a5a">mesa limpa</text>}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

/** A escada da carreira, com o degrau de agora aceso. */
export function Escada54({ nomes, atual }: { nomes: string[]; atual: number }) {
  const w = 200 / nomes.length;
  return (
    <figure className="jus54-fig">
      <svg viewBox="0 0 200 100" role="img" aria-label={`A carreira: ${nomes.map((n, i) => (i === atual ? `${n} (agora)` : n)).join(', ')}`} data-degrau54={atual}>
        {nomes.map((n, i) => {
          const h = 18 + i * (60 / Math.max(1, nomes.length - 1));
          return (
            <g key={n}>
              <rect x={i * w + 2} y={92 - h} width={w - 4} height={h} rx="2" fill={i === atual ? '#c9a227' : i < atual ? '#9aa5b1' : '#e1e5ea'} />
              <text x={i * w + w / 2} y={88} textAnchor="middle" fontSize="6.5" fill="#222">{n.split(' ')[0]}</text>
              {i === atual && <circle cx={i * w + w / 2} cy={92 - h - 7} r="5" fill="#333" />}
            </g>
          );
        })}
      </svg>
      <figcaption>{nomes[atual]}.</figcaption>
    </figure>
  );
}

/** O último júri: sete cédulas (sim = condena), e onde a leitura parou (desde 2008). */
export function Juri54View({ j }: { j: Juri54 }) {
  const sim = j.votos.filter(Boolean).length;
  const rotulo = `${j.titulo}, ${j.ano}: ${j.condenou ? 'condenou' : 'absolveu'}${j.parou ? `, a leitura parou no ${j.parou}º voto` : `, ${sim} a ${7 - sim}`}`;
  return (
    <figure className="jus54-fig">
      <svg viewBox="0 0 210 80" role="img" aria-label={rotulo} data-juri54={j.condenou ? 'condenou' : 'absolveu'}>
        <rect x="0" y="0" width="210" height="80" fill="#efe7d8" />
        {j.votos.map((v, i) => {
          const lido = !j.parou || i < j.parou;
          return (
            <g key={i} opacity={lido ? 1 : 0.35}>
              <circle cx={18 + i * 29} cy="22" r="8" fill="#6b5a48" />
              <rect x={8 + i * 29} y="31" width="20" height="18" rx="3" fill="#6b5a48" />
              <rect x={10 + i * 29} y="54" width="16" height="14" fill={lido ? (v ? '#b03a2e' : '#2e7d32') : '#bbb'} />
              <text x={18 + i * 29} y="64" textAnchor="middle" fontSize="7" fill="#fff">{lido ? (v ? 'SIM' : 'NÃO') : '·'}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function Justica54({ vida, agir }: { vida: Vida; agir: Agir }) {
  const carreira = carreiraJus54(vida);
  if (!carreira) return null;
  const x: Jus54 | undefined = vida.jus54?.carreira === carreira ? vida.jus54 : undefined;
  const assumir = (
    <div className="jus54-acoes" data-assumir56>
      <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'justica54', acao: 'assumir' })}>Assumir o gabinete agora</BotaoAcao>
      <small>Você recebe a pilha de quem saiu (entre 400 e 1.650 processos, conforme o tamanho da cidade) e dois ou três casos para decidir ainda este ano. Caso que ficar sem decisão na virada volta para a pilha e pesa no seu nome. Sem assumir, a mesa só abre no ano novo.</small>
    </div>
  );
  if (!x) return <section className="jus54"><p className="jus54-nota">Você tomou posse em {NOME_CARREIRA54[carreira]} com o ano em andamento.</p>{assumir}</section>;
  const fora = foraDoBrasil54(vida);
  const ano = anoDe(vida.t);
  const casos = x.ano === ano ? x.casos.map(id => ({ id, c: casoVisivel54(vida, id) })).filter(c => c.c) : [];
  return (
    <section className="jus54" aria-label={`A mesa: ${NOME_CARREIRA54[x.carreira]}`}>
      <h3>{onde54(vida, x)}</h3>
      <p className="jus54-nota">Pilha {palavraPilha(x.pilha)}; {x.feitos.toLocaleString('pt-BR')} processos despachados desde {x.desde}. {fora ? 'Entre os colegas e no conselho da carreira' : 'Na corregedoria'}, {fora ? palavraNome(x.rep).replace('na mira da corregedoria', 'na mira do conselho') : palavraNome(x.rep)}.{x.imprensa >= 40 ? ' A imprensa da cidade conhece o seu nome.' : ''}</p>
      <div className="jus54-desenhos">
        <Pilha54 pilha={x.pilha} ano={ano} />
        <Escada54 nomes={degraus54(x.carreira, vida)} atual={degrauAtual54(vida, x)} />
        {x.juri && <Juri54View j={x.juri} />}
      </div>
      <h4>A mesa de {ano}</h4>
      {casos.length === 0 && <p className="jus54-nota">{x.ano === ano ? 'Os casos do ano estão decididos.' : 'Os casos chegam com o ano novo, ou agora, se você assumir o gabinete.'}</p>}
      {x.ano !== ano && assumir}
      {casos.map(({ id, c }) => (
        <article key={id} className="jus54-caso" data-caso54={id}>
          <h5>{c!.titulo}{c!.caso.juri ? ' · júri' : ''}</h5>
          <p>{c!.texto}</p>
          <ul>
            {c!.caso.opcoes.map(o => (
              <li key={o.id}>
                <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'justica54', acao: 'caso', id, escolha: o.id })}>{o.nome}</BotaoAcao>
                <small>{o.sobre}</small>
              </li>
            ))}
          </ul>
        </article>
      ))}
      <h4>O gabinete</h4>
      <div className="jus54-acoes">
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'justica54', acao: 'mutirao' })}>Fazer um mutirão (um mês de noites: a pilha cai 30%)</BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'justica54', acao: 'merecimento' })}>{fora ? 'Candidatar-se à promoção' : 'Inscrever-se na promoção por merecimento'}{x.rep < MERECIMENTO_MIN54 ? ' (o nome ainda não ajuda)' : ''}</BotaoAcao>
      </div>
      {x.livro.length > 0 && (
        <details className="jus54-livro">
          <summary>O que passou pela mesa</summary>
          <ul>{x.livro.slice(0, 12).map((l, i) => <li key={i}><b>{l.ano}</b> · {l.texto}</li>)}</ul>
        </details>
      )}
    </section>
  );
}
