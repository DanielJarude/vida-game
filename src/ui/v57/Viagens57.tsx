/**
 * VIDA 57 · fase 7: a aba de viagens novas. Por região, com uma região já aberta (a aba nunca aparece vazia: sem idade,
 * diz o que falta); cada destino com o país, o preço de partida, o aviso de fechado (com o motivo e o ano em que reabre)
 * e a vontade de voltar; aberto, o motivo, a companhia, o meio que a época permite (com os dias de caminho e o preço) e
 * a duração, com a conta inteira antes de ir.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { dinheiro } from '../../motor/texto';
import { companhiasDeViagem } from '../../motor/sistemas/experiencias';
import { NOME_REGIAO57, VISTO57, nomeDoPais57, type Destino57, type Regiao57 } from '../../motor/dados57/destinos57';
import {
  NOME_MEIO57, NOME_MOTIVO57, chanceDoVisto57, contaDaViagem57, destinosDaVida57, fechado57, meios57, motivosDoDestino57, pedeVisto57, portaDaViagem57, temVisto57,
  type Meio57, type Motivo57
} from '../../motor/v57/viagem/viagem57';
import './viagens57.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'viagem57', ...op } } as unknown as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const emDez = (p: number) => `${Math.max(1, Math.round(p * 10))} em dez`;

/** O que a aba mostra, em dados (o teste confere): as regiões com destino, quantos abertos e quantos fechados. */
export function resumoDasViagens57(vida: Vida): { regioes: Regiao57[]; abertos: number; fechados: number; porta?: string } {
  const ds = destinosDaVida57(vida);
  const regioes = (Object.keys(NOME_REGIAO57) as Regiao57[]).filter(r => ds.some(d => d.regiao === r));
  const fechados = ds.filter(d => fechado57(vida, d)).length;
  return { regioes, abertos: ds.length - fechados, fechados, porta: portaDaViagem57(vida) };
}

function Destino({ vida, agir, d, motivo }: { vida: Vida; agir: Agir; d: Destino57; motivo: Motivo57 }) {
  // VIDA 59: o motivo é escolhido antes, no alto da tela (era um botão dentro de cada destino).
  const motivos = motivosDoDestino57(vida, d);
  const [com, setCom] = useState('so');
  const m = motivos.includes(motivo) ? motivo : motivos[0];
  const companhias = companhiasDeViagem(vida);
  const quem = m === 'trabalho' ? 'so' : com;
  const opcoes = meios57(vida, d, quem);
  const [meio, setMeio] = useState<Meio57>(opcoes[0].meio);
  const escolhido = opcoes.find(o => o.meio === meio) ?? opcoes[0];
  const visto = pedeVisto57(vida, d) && !temVisto57(vida, d.pais);
  return (
    <div className="viagens57__corpo">
      <p className="nota">{d.descricao}{d.evento ? ` A festa é em ${d.evento}.` : ''}{d.fe ? ` Lugar de fé (${d.fe}).` : ''}</p>
      {visto && (
        <div className="viagens57__visto" data-visto57={d.pais}>
          <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'visto', pais: d.pais })}>
            Pedir o visto ({nomeDoPais57(d.pais)})<small className="mesa42__efeito">A taxa é de {dinheiro(VISTO57[d.pais].custo)} e não volta. Pedidos como o seu são aceitos {emDez(chanceDoVisto57(vida))}. Vale por {VISTO57[d.pais].anos} anos.</small>
          </BotaoAcao>
        </div>
      )}
      {m === 'trabalho' ? <p className="nota">A trabalho, vai só você: a firma paga o transporte e mais da metade da hospedagem.</p> : companhias.length > 1 && (
        <div className="viagens57__grupo" role="radiogroup" aria-label="Com quem">
          {companhias.map(c => <label key={c.id}><input type="radio" name={`com-${d.id}`} checked={com === c.id} onChange={() => setCom(c.id)} /> {c.rotulo}</label>)}
        </div>
      )}
      <div className="viagens57__grupo" role="radiogroup" aria-label="Como ir">
        {opcoes.map(o => (
          <label key={o.meio} data-meio57={o.meio}>
            <input type="radio" name={`meio-${d.id}`} checked={escolhido.meio === o.meio} onChange={() => setMeio(o.meio)} /> {cap(NOME_MEIO57[o.meio])}
            <small> · {o.caminho ? `${o.caminho} dias de caminho, ida e volta` : 'chega no mesmo dia'}{m === 'trabalho' ? ' · pago pela firma' : ` · ${dinheiro(o.transporte)}`}{o.nota ? ` · ${o.nota}` : ''}</small>
          </label>
        ))}
      </div>
      <div className="grupo-acoes">
        {d.dias.map(n => {
          const c = contaDaViagem57(vida, d, n, m, escolhido.meio, quem);
          return c && (
            <BotaoAcao key={n} vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'ir', destino: d.id, dias: n, motivo: m, meio: escolhido.meio, com: quem })}>
              {`${n} dias lá${c.diasFora > n ? ` + ${c.diasFora - n} de caminho` : ''} · ${dinheiro(c.total)}`}<small className="mesa42__efeito">{c.diasFora} dias fora de casa ao todo. Transporte {dinheiro(c.transporte)}, hospedagem e dia a dia {dinheiro(c.hospedagem)}.</small>
            </BotaoAcao>
          );
        })}
      </div>
    </div>
  );
}

/** VIDA 59: os motivos que esta vida tem agora (só os que algum destino aceita), na ordem de sempre. */
export function motivosDaVida59(vida: Vida): Motivo57[] {
  const tem = new Set(destinosDaVida57(vida).flatMap(d => motivosDoDestino57(vida, d)));
  return (['ferias', 'trabalho', 'evento', 'familia', 'romaria'] as Motivo57[]).filter(x => tem.has(x));
}
const NOTA_DO_MOTIVO59: Record<Motivo57, string> = {
  ferias: 'Férias: você paga tudo e escolhe com quem vai.',
  trabalho: 'A trabalho: vai só você, e a firma paga o transporte e mais da metade da hospedagem.',
  evento: 'Festa ou evento: só os lugares que têm festa, na data dela.',
  familia: 'Visitar a família: os parentes que moram longe.',
  romaria: 'Romaria: os lugares de fé.'
};

export function Viagens57({ vida, agir }: { vida: Vida; agir: Agir }) {
  const r = resumoDasViagens57(vida);
  const [regiao, setRegiao] = useState<Regiao57 | null>(null);
  const [aberto, setAberto] = useState<string | null>(null);
  const [motivo, setMotivo] = useState<Motivo57>('ferias');
  if (r.porta) return (
    <section className="viagens57" data-viagens57="porta" aria-label="Para onde ir">
      <p className="viagens57__titulo">Para onde ir</p>
      <p className="nota">{r.porta}</p>
    </section>
  );
  const todos = destinosDaVida57(vida);
  // VIDA 59 · o motivo primeiro: ele decide que lugares aparecem, quem vai junto e quem paga o transporte.
  const motivos = motivosDaVida59(vida);
  const m = motivos.includes(motivo) ? motivo : motivos[0];
  const ds = todos.filter(d => motivosDoDestino57(vida, d).includes(m));
  const regioes = r.regioes.filter(x => ds.some(d => d.regiao === x));
  const atual = regiao && regioes.includes(regiao) ? regiao : regioes.find(x => x !== 'familia') ?? regioes[0];
  const lista = ds.filter(d => d.regiao === atual);
  return (
    <section className="viagens57" data-viagens57="aberta" data-abertos57={r.abertos} data-fechados57={r.fechados} aria-label="Para onde ir">
      <p className="viagens57__titulo">Para onde ir</p>
      <p className="nota">{r.abertos} lugares à escolha neste ano{r.fechados ? `; ${r.fechados} fechados agora, com o motivo dito em cada um` : ''}.</p>
      <div className="viagens57__grupo viagens57__motivo" role="radiogroup" aria-label="O motivo da viagem" data-motivo59={m}>
        <span className="viagens57__rotulo">Primeiro, o motivo:</span>
        {motivos.map(x => <label key={x}><input type="radio" name="motivo59" checked={m === x} onChange={() => { setMotivo(x); setAberto(null); }} /> {NOME_MOTIVO57[x]}</label>)}
      </div>
      <p className="nota" data-motivo-nota59>{NOTA_DO_MOTIVO59[m]} {ds.length} {ds.length === 1 ? 'lugar serve' : 'lugares servem'} a este motivo.</p>
      <div className="viagens57__regioes" role="tablist" aria-label="Regiões">
        {regioes.map(x => <button key={x} type="button" role="tab" aria-selected={atual === x} className={`viagens57__regiao${atual === x ? ' viagens57__regiao--ativa' : ''}`} onClick={() => { setRegiao(x); setAberto(null); }}>{NOME_REGIAO57[x]}</button>)}
      </div>
      <ul className="viagens57__lista">
        {lista.map(d => {
          const f = fechado57(vida, d);
          const barato = Math.min(...meios57(vida, d).map(o => o.transporte)) + (contaDaViagem57(vida, d, d.dias[0], m, meios57(vida, d)[0].meio)?.hospedagem ?? 0);
          return (
            <li key={d.id} className={`viagens57__destino${f ? ' viagens57__destino--fechado' : ''}`} data-destino57={d.id} data-fechado57={f ? 1 : 0}>
              <button type="button" className="viagens57__cabeca" aria-expanded={aberto === d.id} disabled={!!f} onClick={() => setAberto(a => (a === d.id ? null : d.id))}>
                <span className="viagens57__nome">{cap(d.nome)}{vida.viagem57?.voltar[d.id] && <small> · ficou a vontade de voltar</small>}</span>
                <span className="viagens57__onde">{d.regiao === 'em_casa' || d.regiao === 'familia' ? '' : nomeDoPais57(d.pais)}{d.evento ? ` · ${d.evento}` : ''}</span>
                {!f && <span className="viagens57__preco">a partir de {dinheiro(barato)}</span>}
              </button>
              {f && <p className="viagens57__aviso">Fechado: {f.motivo}. {f.reabre ? `Reabre em ${f.reabre}.` : 'Sem data para reabrir.'}</p>}
              {!f && aberto === d.id && <Destino vida={vida} agir={agir} d={d} motivo={m} />}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
export default Viagens57;
