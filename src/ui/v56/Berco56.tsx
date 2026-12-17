/**
 * VIDA 56 · fase 8, o BERÇO na tela (manual, seção 9; modelo MESA). O desenho é a casa de onde você veio, e ele muda com
 * o berço: o barraco de um cômodo (com a luz apagada quando a casa está no limite), a casa simples, o sobrado com carro
 * na garagem, a mansão com portão e piscina, a propriedade com guarita, heliponto e segurança. Sobre a casa, o que está
 * acontecendo: o envelope na porta enquanto uma situação espera a sua resposta, e o cofre aceso enquanto o fundo deposita.
 * Nada no desenho é botão: as respostas ficam na lista, cada uma com o efeito dito antes.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao, Secao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { bercoDe56, NOME_BERCO56, principal, recursosDaFamilia, type Berco56 } from '../../motor/sistemas/origem';
import { casoAberto56, oQueOBercoDa56 } from '../../motor/v56/familia/berco56';
import './vida56.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

export interface Casa56Props { berco: Berco56; semLuz: boolean; espera: boolean; fundo: boolean }
/** A casa de origem. */
export function CasaDeOrigem56({ berco, semLuz, espera, fundo }: Casa56Props) {
  const janela = semLuz ? '#3a3a3a' : '#f6d77a';
  const rotulo = `A casa de onde você veio, de uma ${NOME_BERCO56[berco]}: ${{
    pobre: `um cômodo de tijolo sem reboco${semLuz ? ', com a luz apagada' : ''}`,
    comum: 'uma casa simples, com muro baixo',
    rica: 'um sobrado com carro na garagem',
    milionaria: 'uma mansão com portão e piscina',
    bilionaria: 'uma propriedade com guarita, heliponto e segurança no portão'
  }[berco]}${espera ? '; um envelope na porta: uma situação espera a sua resposta' : ''}${fundo ? '; o cofre aceso: o fundo deposita todo mês' : ''}`;
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 150" role="img" aria-label={rotulo} data-berco56={berco} data-semluz56={semLuz ? 1 : 0} data-espera56={espera ? 1 : 0} data-fundo56={fundo ? 1 : 0}>
        <rect width="360" height="112" fill="#dbe8f0" />
        <rect y="112" width="360" height="38" fill={berco === 'pobre' ? '#b9a48a' : '#9fbf8f'} />
        {berco === 'pobre' && (
          <g>
            <rect x="140" y="70" width="80" height="42" fill="#b5651d" stroke="#7a4313" />
            <polygon points="134,70 226,70 220,60 140,60" fill="#8d8d8d" />
            <rect x="152" y="82" width="16" height="14" fill={janela} stroke="#5a3210" />
            <rect x="188" y="86" width="16" height="26" fill="#6b4a2b" />
            <line x1="60" y1="40" x2="140" y2="62" stroke="#555" strokeWidth="1" />
            <rect x="56" y="36" width="4" height="76" fill="#6b4a2b" />
          </g>
        )}
        {berco === 'comum' && (
          <g>
            <rect x="120" y="62" width="120" height="50" fill="#f1e3c6" stroke="#a58d63" />
            <polygon points="112,62 248,62 180,34" fill="#b5553a" />
            <rect x="134" y="76" width="22" height="18" fill={janela} stroke="#8a744d" />
            <rect x="204" y="76" width="22" height="18" fill={janela} stroke="#8a744d" />
            <rect x="170" y="82" width="20" height="30" fill="#7a5632" />
            <rect x="90" y="100" width="180" height="12" fill="none" stroke="#8a8a8a" strokeDasharray="6 3" />
          </g>
        )}
        {berco === 'rica' && (
          <g>
            <rect x="96" y="44" width="130" height="68" fill="#f5efe2" stroke="#a8a08c" />
            <polygon points="88,44 234,44 161,20" fill="#7c4a3a" />
            {[0, 1, 2].map(k => <rect key={k} x={108 + k * 40} y="54" width="24" height="18" fill={janela} stroke="#8a8370" />)}
            <rect x="108" y="84" width="24" height="18" fill={janela} stroke="#8a8370" />
            <rect x="150" y="82" width="22" height="30" fill="#5c4030" />
            <rect x="226" y="72" width="64" height="40" fill="#e3dccb" stroke="#a8a08c" />
            <rect x="238" y="92" width="40" height="14" rx="5" fill="#35506b" />
            <circle cx="246" cy="107" r="4" fill="#222" /><circle cx="270" cy="107" r="4" fill="#222" />
          </g>
        )}
        {(berco === 'milionaria' || berco === 'bilionaria') && (
          <g>
            <rect x="80" y="40" width="200" height="72" fill="#fbf8f1" stroke="#b9b29f" />
            <rect x="150" y="24" width="60" height="88" fill="#fffdf8" stroke="#b9b29f" />
            <polygon points="144,24 216,24 180,8" fill="#5b6470" />
            {[0, 1].map(l => [0, 1, 2, 3, 4, 5].map(k => (k === 2 || k === 3) && l === 1 ? null : <rect key={`${l}${k}`} x={90 + k * 32} y={50 + l * 30} width="18" height="18" fill={janela} stroke="#9a937f" />))}
            <rect x="170" y="80" width="20" height="32" fill="#4a3526" />
            <rect x="24" y="120" width="60" height="18" rx="9" fill="#5db7d6" stroke="#fff" />
            <rect x="0" y="104" width="360" height="3" fill="#333" />
            {Array.from({ length: 30 }, (_, k) => <rect key={k} x={k * 12} y="94" width="2" height="18" fill="#333" />)}
          </g>
        )}
        {berco === 'bilionaria' && (
          <g>
            <rect x="300" y="84" width="34" height="28" fill="#d8d8d8" stroke="#777" />
            <rect x="306" y="90" width="12" height="10" fill="#7fb2c9" />
            <circle cx="292" cy="104" r="4" fill="#222" /><rect x="289" y="108" width="6" height="12" fill="#222" />
            <circle cx="300" cy="30" r="14" fill="none" stroke="#c0392b" strokeWidth="2" />
            <text x="300" y="35" textAnchor="middle" fontSize="13" fontWeight="700" fill="#c0392b">H</text>
          </g>
        )}
        {espera && <g><rect x="176" y="100" width="14" height="9" fill="#fff" stroke="#c0392b" /><polyline points="176,100 183,106 190,100" fill="none" stroke="#c0392b" /></g>}
        {fundo && <g><rect x="318" y="122" width="26" height="22" rx="2" fill="#39424e" /><circle cx="331" cy="133" r="5" fill="#f6d77a" /></g>}
      </svg>
      <figcaption>{rotulo}.</figcaption>
    </figure>
  );
}

/** O cartão do berço: a casa de onde você veio, o que ela cobre agora e a situação à sua espera. */
export function Berco56({ vida, agir }: { vida: Vida; agir: Agir }) {
  if (!principal(vida)) return null;
  const berco = bercoDe56(vida);
  const aberto = casoAberto56(vida);
  const linhas = oQueOBercoDa56(vida);
  const fundo = vida.berco56?.fundo;
  const livro = (vida.berco56?.livro ?? []).slice(0, 4);
  return (
    <Secao titulo={`O berço: ${NOME_BERCO56[berco]}`}>
      <CasaDeOrigem56 berco={berco} semLuz={berco === 'pobre' && recursosDaFamilia(vida).folga === 0} espera={!!aberto} fundo={!!fundo && anoDe(vida.t) <= fundo.ate} />
      {linhas.length > 0 && (
        <ul className="origem-do-dinheiro" aria-label="O que a casa de origem cobre agora">
          {linhas.map(l => <li key={l.oque} data-tem56={l.tem ? 1 : 0}><strong>{l.oque}</strong> · {l.valor}</li>)}
        </ul>
      )}
      {aberto && (
        <div className="v56-caso" data-caso56={aberto.caso.id}>
          <h4>{aberto.caso.titulo}</h4>
          <p>{aberto.texto}</p>
          <ul className="v56-saidas">
            {aberto.saidas.map(o => (
              <li key={o.id}>
                <BotaoAcao vida={vida} acao={P({ o: 'berco56', id: aberto.caso.id, escolha: o.id })} agir={agir} variante={o.padrao ? 'secundario' : 'discreto'}>{o.nome}</BotaoAcao>
                <span className="nota"> {o.sobre}{o.padrao ? ' (É o que acontece se você não responder até o fim do ano.)' : ''}</span>
              </li>
            ))}
          </ul>
          <p className="nota">Muda no desenho: o envelope sai da porta quando você responde. O que a resposta muda (dinheiro, escola, a relação com a casa) vale a partir de agora.</p>
        </div>
      )}
      {livro.length > 0 && (
        <ul className="v56-livro" aria-label="O que o berço já pediu de você">
          {livro.map((l, k) => <li key={k}><strong>{l.ano}</strong> · {l.texto}</li>)}
        </ul>
      )}
    </Secao>
  );
}
