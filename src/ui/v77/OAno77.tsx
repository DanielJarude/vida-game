/**
 * VIDA 77 · O ANO EM DINHEIRO. O que entrou, o que saiu e com o quê, real por real: o ano fechado e o que já andou neste.
 * As linhas são as do extrato (`motor/sistemas/extrato`), que somam exatamente o que a conta andou. As taxas, os juros e os
 * impostos têm a soma à parte: saíam misturados, e ninguém via quanto custavam.
 */
import { useState } from 'react';
import type { LinhaExtrato, Vida } from '../../motor/tipos';
import { extratoAberto } from '../../motor/sistemas/extrato';
import { anoDe } from '../../motor/tempo';
import { dinheiroCurto } from '../apresentar';
import { Abas67 } from '../v67/Abas67';
import './oano77.css';

const TAXA = /\b(taxas?|tarifas?|juros|impostos?|multas?|comiss(ão|ões)|anuidade|contribuiç(ão|ões)|IPTU|IPVA|imposto de renda|cartório|escritura)\b/i;
export interface Ano77 { entrou: number; saiu: number; ficou: number; entradas: LinhaExtrato[]; saidas: LinhaExtrato[]; taxas: number; aplicou: number }
/** As contas da tela (o teste confere: entrou − saiu = o que a conta andou). */
export function contasDoAno77(linhas: readonly LinhaExtrato[]): Ano77 {
  const l = linhas.filter(x => Math.abs(x.conta) >= 0.5), por = (s: 1 | -1) => l.filter(x => x.conta * s > 0).sort((a, b) => Math.abs(b.conta) - Math.abs(a.conta));
  const entradas = por(1), saidas = por(-1), soma = (xs: LinhaExtrato[]) => xs.reduce((s, x) => s + Math.abs(x.conta), 0);
  return { entradas, saidas, entrou: soma(entradas), saiu: soma(saidas), ficou: soma(entradas) - soma(saidas), taxas: soma(saidas.filter(x => TAXA.test(x.rotulo))), aplicou: soma(saidas.filter(x => x.tipo === 'aporte')) };
}

function Lista({ titulo, l, sinal }: { titulo: string; l: LinhaExtrato[]; sinal: '+' | '−' }) {
  const [todas, setTodas] = useState(false), maior = Math.max(1, ...l.map(x => Math.abs(x.conta)));
  if (!l.length) return null;
  return (
    <section className="ano77__lista" aria-label={titulo}>
      <h4>{titulo}</h4>
      <ul>{(todas ? l : l.slice(0, 5)).map(x => (
        <li key={`${x.tipo}${x.rotulo}`}><span>{x.rotulo}</span><strong className={sinal === '+' ? 'ganho' : 'perda'}>{sinal} {dinheiroCurto(Math.abs(x.conta))}</strong><i aria-hidden="true" data-sinal={sinal} style={{ width: `${Math.max(2, Math.abs(x.conta) / maior * 100)}%` }} /></li>
      ))}</ul>
      {l.length > 5 && <button type="button" className="botao botao--discreto" aria-expanded={todas} onClick={() => setTodas(t => !t)}>{todas ? 'Só as maiores' : `Ver as ${l.length}`}</button>}
    </section>
  );
}

export function OAno77({ vida }: { vida: Vida }) {
  const fechado = vida.financas.extrato, aberto = extratoAberto(vida);
  const [qual, setQual] = useState<'fechado' | 'aberto'>(fechado ? 'fechado' : 'aberto');
  const e = qual === 'fechado' && fechado ? fechado : aberto, c = contasDoAno77(e.linhas);
  const anoFechado = fechado ? anoDe(fechado.tFim ?? vida.t) : undefined;
  return (
    <section className="ano77" aria-label="O ano em dinheiro">
      {fechado && <Abas67 nivel={3} rotulo="Qual ano" itens={[{ id: 'fechado' as const, rotulo: `O ano que fechou (${anoFechado})` }, { id: 'aberto' as const, rotulo: 'Desde então' }]} atual={qual} aoMudar={setQual} />}
      {!c.entradas.length && !c.saidas.length ? <p className="vazio">{qual === 'aberto' ? 'Nada mexeu na conta desde o fechamento.' : 'Nada mexeu na conta neste ano.'}</p> : <>
        <dl className="ano77__resumo">
          <div><dt>Entrou</dt><dd className="ganho">{dinheiroCurto(c.entrou)}</dd></div>
          <div><dt>Saiu</dt><dd className="perda">{dinheiroCurto(c.saiu)}</dd></div>
          <div><dt>{c.ficou >= 0 ? 'Ficou na conta' : 'Faltou'}</dt><dd>{dinheiroCurto(Math.abs(c.ficou))}</dd></div>
          {c.taxas > 0 && <div><dt>Taxas, juros e impostos</dt><dd>{dinheiroCurto(c.taxas)}</dd></div>}
        </dl>
        {c.aplicou > 0 && <p className="nota">Do que saiu, {dinheiroCurto(c.aplicou)} foram para as suas aplicações: continua seu.</p>}
        <Lista titulo="De onde veio" l={c.entradas} sinal="+" />
        <Lista titulo="Para onde foi" l={c.saidas} sinal="−" />
      </>}
    </section>
  );
}
