/**
 * VIDA 70 · AS VIDAS DESAFIO: a tela de escolher uma vida já no meio do caminho e as peças que cada uma libera.
 * Aberta da tela inicial; os rostos são sorteados da semente de cada desafio (os mesmos para todo mundo).
 */
import { useState } from 'react';
import type { ControleVida } from '../useVida';
import { DESAFIOS70, desafioDaPeca70, peca70, PECAS70, type Desafio70 } from '../../motor/dados/desafios70';
import { Retrato } from '../avatar/Retrato';
import { DesenhoExclusivo70 } from '../ilustracao/exclusivos70';
import { Partes67 } from '../v67/Partes67';
import { ROSTOS70 } from './rostosDesafio70';
import './desafios70.css';

const reais = (n: number) => `R$ ${n.toLocaleString('pt-BR')}`;
const Rosto = ({ d, t }: { d: Desafio70; t: number }) => <Retrato especie={undefined} genero={d.genero} idade={d.idade} visual={ROSTOS70[d.id].visual} semente={ROSTOS70[d.id].semente ?? 'eu'} tamanho={t} rotulo={`${d.nome}, ${d.idade} anos`} />;

export function Desafios70({ c }: { c: ControleVida }) {
  const [aberto, setAberto] = useState<string | null>(null);
  const [anda, setAnda] = useState<{ anos: number; de: number } | null>(null);
  const [erro, setErro] = useState(false);
  const livres = c.estatisticas?.desbloqueios ?? [];
  const d = DESAFIOS70.find(x => x.id === aberto);
  const comecar = async (x: Desafio70) => {
    setErro(false); setAnda({ anos: 0, de: x.idade });
    if (!(await c.comecarDesafio70(x.id, setAnda))) { setErro(true); setAnda(null); }
  };
  const substitui = c.salva && !c.salva.morta ? c.salva.nome : undefined;
  return (
    <main className="desafios70">
      <button type="button" className="botao botao--discreto" disabled={!!anda} onClick={() => { if (d) setAberto(null); else c.setTela('inicio'); }}>← {d ? 'Vidas Desafio' : 'Início'}</button>
      <h1>{d ? d.titulo : 'Vidas Desafio'}</h1>
      {d ? (
        <div className="desafios70__um">
          <div className="desafios70__premio">
            <DesenhoExclusivo70 id={d.peca} largura={280} />
            <b>{peca70(d.peca)!.nome}</b><small>{peca70(d.peca)!.oque}</small>
            <small>{livres.includes(d.peca) ? 'Você já liberou esta peça' : 'Liberada quando você cumprir'}</small>
          </div>
          <div>
            <div className="desafios70__cena"><Rosto d={d} t={92} /><p><b>{d.nome}, {d.idade} anos, {d.onde}</b><br />{d.situacao}</p></div>
            <h2>O que cumprir</h2>
            <p className="desafios70__alvo">{d.objetivo}</p>
            <h2>Como você começa</h2>
            <ul>{d.comeca.map(x => <li key={x}>{x}</li>)}</ul>
            <p className="nota">{d.dica}</p>
            {anda ? <p role="status" className="desafios70__anda"><progress max={anda.de} value={anda.anos} aria-label="Montando a vida" /> {anda.anos < 1 ? 'Nascendo…' : `Vivendo os ${anda.anos} anos até aqui…`}</p>
              : <button type="button" className="botao botao--principal" disabled={!c.pronto} onClick={() => void comecar(d)}>Começar esta vida</button>}
            {erro && <p role="alert">Não deu para montar esta vida agora. Tente de novo.</p>}
            {substitui && !anda && <p className="nota">Começar na Vida {c.espaco} substitui {substitui}. Para guardar as duas, volte ao início e escolha um espaço vazio.</p>}
          </div>
        </div>
      ) : (
        <Partes67 chave="desafios70" rotulo="Partes de Vidas Desafio" padrao="todas" partes={[
          { id: 'todas' as const, rotulo: 'Escolher', ver: () => <>
            <p className="nota">Uma vida já no meio do caminho e uma coisa a cumprir. Quem cumpre libera uma peça que não existe em outro lugar.</p>
            <ul className="desafios70__lista">{DESAFIOS70.map(x => (
              <li key={x.id}><button type="button" onClick={() => setAberto(x.id)}>
                <Rosto d={x} t={76} />
                <span className="desafios70__texto"><b>{x.titulo}</b><span>{x.idade} anos. {x.situacao}</span><small>{x.objetivo} · {x.nivel}</small></span>
                <span className={`desafios70__mini${livres.includes(x.peca) ? '' : ' desafios70__mini--trava'}`}><DesenhoExclusivo70 id={x.peca} largura={104} rotulo={livres.includes(x.peca) ? `${peca70(x.peca)!.nome}, liberada` : 'Peça trancada'} /></span>
              </button></li>))}</ul>
          </> },
          { id: 'pecas' as const, rotulo: 'Suas peças', conta: livres.length, ver: () => <>
            <p className="nota">Liberar não é ganhar: em cada vida, a peça ainda precisa ser comprada. Os carros ficam na concessionária; as roupas, nas lojas de roupa e de calçado.</p>
            <ul className="desafios70__pecas">{PECAS70.map(p => { const tem = livres.includes(p.id); return (
              <li key={p.id} className={tem ? '' : 'desafios70__trava'}><DesenhoExclusivo70 id={p.id} largura={170} rotulo={tem ? p.nome : 'Peça trancada'} /><b>{tem ? p.nome : 'Peça trancada'}</b><small>{tem ? `${p.oque}. ${reais(p.preco)}` : `Cumpra "${desafioDaPeca70(p.id)!.titulo}"`}</small></li>); })}</ul>
          </> }
        ]} />
      )}
    </main>
  );
}
