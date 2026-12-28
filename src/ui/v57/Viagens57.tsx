/**
 * VIDA 57 · fase 7, na forma da 73: a página de um destino por região. A companhia, o visto, o meio que a época permite
 * (com os dias de caminho e o preço) e a duração, com a conta inteira antes de ir. A lista mora em `v73/ParaOndeIr73`.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { dinheiro } from '../../motor/texto';
import { companhiasDeViagem } from '../../motor/sistemas/experiencias';
import { VISTO57, nomeDoPais57, type Destino57 } from '../../motor/dados57/destinos57';
import { NOME_MEIO57, chanceDoVisto57, contaDaViagem57, meios57, motivosDoDestino57, pedeVisto57, temVisto57, type Meio57, type Motivo57 } from '../../motor/v57/viagem/viagem57';
import './viagens57.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'viagem57', ...op } } as unknown as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const emDez = (p: number) => `${Math.max(1, Math.round(p * 10))} em dez`;

export function Destino57NaPagina({ vida, agir, d, motivo }: { vida: Vida; agir: Agir; d: Destino57; motivo: Motivo57 }) {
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
