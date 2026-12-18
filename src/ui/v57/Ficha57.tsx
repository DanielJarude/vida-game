/**
 * VIDA 57 · fase 17: a volta de quem foi condenado, na tela. A PENA desenhada numa régua (do começo ao fim, com o
 * ponto de hoje; depois, a condicional na mesma régua), a ficha linha a linha com o que ainda pesa, os portões que ela
 * fecha com a data em que reabrem, a regra da condicional por decidir e quem dá uma chance.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { REGRAS_DA_CONDICIONAL57, casoDaCondicional57, chances57, fichaAtiva57, fichaVisivel57, naCondicional57, nomeDaCondicional57, penaEmNumeros57, portoesDaFicha57, temTornozeleira57 } from '../../motor/v57/crime/ficha57';
import './ficha57.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'crime57', ...op } } as unknown as Acao);

/** O que a régua e a ficha mostram, em dados (o teste confere isto). */
export function cenaDaFicha57(vida: Vida): { fase: 'pena' | 'condicional' | 'livre'; hoje: number; pesa: boolean; linhas: number; portoes: string[]; caso?: string; chances: number; tornozeleira: boolean } {
  const pena = penaEmNumeros57(vida);
  const cond = naCondicional57(vida) ? vida.crime57!.condicional! : undefined;
  const hoje = pena ? Math.round(pena.cumpridos / Math.max(1, pena.cumpridos + pena.faltam) * 100) : cond ? Math.round((vida.t - cond.desde) / Math.max(1, cond.ate - cond.desde) * 100) : 100;
  const caso = casoDaCondicional57(vida);
  return {
    fase: pena ? 'pena' : cond ? 'condicional' : 'livre', hoje: Math.max(0, Math.min(100, hoje)), pesa: fichaAtiva57(vida), linhas: fichaVisivel57(vida).length,
    portoes: portoesDaFicha57(vida).map(p => p.o), ...(caso ? { caso: caso.tipo } : {}), chances: chances57(vida).length, tornozeleira: !!cond && temTornozeleira57(vida)
  };
}

export function Ficha57({ vida, agir, semFolha }: { vida: Vida; agir: Agir; /** A tela já lista os antecedentes: não repetir a folha. */ semFolha?: boolean }) {
  const linhas = fichaVisivel57(vida);
  const pena = penaEmNumeros57(vida);
  const cond = naCondicional57(vida) ? vida.crime57!.condicional! : undefined;
  if (!linhas.length && !pena && !cond) return null;
  const cena = cenaDaFicha57(vida);
  const portoes = portoesDaFicha57(vida);
  const caso = casoDaCondicional57(vida);
  const chances = chances57(vida);
  const de = pena ? pena.inicio : cond?.desde, ate = pena ? pena.fim : cond?.ate;
  return (
    <section className="ficha57" aria-label="A pena e a volta" data-fase57={cena.fase} data-pesa57={cena.pesa ? '1' : '0'}>
      {(pena || cond) && de !== undefined && ate !== undefined && (
        <>
          <h4>{pena ? 'A pena, em números' : `${nomeDaCondicional57(vida).replace(/^./, m => m.toUpperCase())}`}</h4>
          <svg className="ficha57__regua" viewBox="0 0 300 44" role="img" aria-label={`${pena ? 'A pena' : 'A condicional'}: de ${anoDe(de)} a ${anoDe(ate)}; ${cena.hoje}% cumprido`}>
            <rect x="10" y="14" width="280" height="10" rx="5" className="ficha57__trilho" />
            <rect x="10" y="14" width={280 * cena.hoje / 100} height="10" rx="5" className={`ficha57__feito ficha57__feito--${cena.fase}`} data-feito57={cena.hoje} />
            <circle cx={10 + 280 * cena.hoje / 100} cy="19" r="6" className="ficha57__hoje" />
            <text x="10" y="40" className="ficha57__ano">{anoDe(de)}</text>
            <text x="290" y="40" textAnchor="end" className="ficha57__ano">{anoDe(ate)}</text>
            <text x={Math.max(34, Math.min(266, 10 + 280 * cena.hoje / 100))} y="9" textAnchor="middle" className="ficha57__ano">hoje</text>
          </svg>
          {pena && <p>{pena.texto}</p>}
          {cond && <><p>Vai até {String((cond.ate % 12) + 1).padStart(2, '0')}/{anoDe(cond.ate)}.{cond.faltas ? ` Você já descumpriu ${cond.faltas} ${cond.faltas === 1 ? 'vez' : 'vezes'} sem ser pego.` : ''}</p><ul className="ficha57__regras" aria-label="As regras">{REGRAS_DA_CONDICIONAL57.map(r => <li key={r}>{r}</li>)}</ul></>}
        </>
      )}
      {caso && (
        <div className="ficha57__caso" data-caso57={caso.tipo}>
          <h5>{caso.titulo}</h5>
          <p>{caso.texto}</p>
          <div className="ficha57__botoes">{caso.saidas.map(s => <BotaoAcao key={s.id} vida={vida} agir={agir} variante={s.id === 'descumprir' ? 'discreto' : undefined} acao={P({ acao: 'condicional', saida: s.id })}>{s.texto}<small className="mesa42__efeito">{s.efeito}</small></BotaoAcao>)}</div>
        </div>
      )}
      {linhas.length > 0 && !semFolha && (
        <table className="ficha57__folha" aria-label="O que consta">
          <thead><tr><th>Ano</th><th>O quê</th><th>Desfecho</th><th>Hoje</th></tr></thead>
          <tbody>{linhas.map((l, k) => <tr key={k} data-pesa57={l.pesa ? '1' : '0'}><td>{l.ano}</td><td>{l.crime}</td><td>{l.desfecho}{l.pena ? ` (${l.pena})` : ''}</td><td>{l.situacao}</td></tr>)}</tbody>
        </table>
      )}
      {portoes.length > 0 && (
        <div>
          <h5>O que a ficha fecha, e até quando</h5>
          <ul className="ficha57__portoes">{portoes.map(p => <li key={p.o} data-portao57={p.estado}><strong>{p.o}</strong> {p.texto}{p.ate ? ` Até ${p.ate}.` : ''}</li>)}</ul>
        </div>
      )}
      {chances.length > 0 && (
        <div data-chances57={chances.length}>
          <h5>Quem dá uma chance</h5>
          <div className="ficha57__botoes">{chances.map(c => <BotaoAcao key={c.quem} vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'chance', quem: c.quem })}>{c.nome}<small className="mesa42__efeito">{Math.round(c.chance * 10)} em cada 10 vezes sai um emprego, sem pergunta sobre a ficha. Um pedido por ano.</small></BotaoAcao>)}</div>
        </div>
      )}
    </section>
  );
}
