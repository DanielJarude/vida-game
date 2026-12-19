/**
 * VIDA 57 · fase 19: o modo rápido na tela. O jogo anda sozinho (um passo de cada vez, para o botão de parar responder
 * sempre) até a próxima decisão que pesa; a cada parada, o resumo do trecho em três linhas e o trecho desenhado (uma
 * marca por ano andado). Dá para sair a qualquer momento: a vida é a mesma, no ritmo normal.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { motorCarregado } from '../motor';
import './rapido57.css';

type Motivo = 'decisao' | 'idade' | 'trecho' | 'morte' | 'aviso' | 'espera';
export interface Parada57 { motivo: Motivo; de: number; ate: number; linhas: string[]; texto: string }
/** O que o modo precisa do controle da vida (o teste dá um controle de mentira com o motor de verdade). */
export interface ControleRapido57 { vida: Vida | null; passoRapido57: (anosNoTrecho: number) => { vida: Vida; parou?: Motivo; aviso?: string; viveu?: boolean } | null }

export function useRapido57(c: ControleRapido57) {
  const [fase, setFase] = useState<'desligado' | 'andando' | 'parado'>('desligado');
  const [parada, setParada] = useState<Parada57 | null>(null);
  const trecho = useRef({ bio: 0, de: 0, anos: 0 });
  const vida = c.vida;
  const passo = c.passoRapido57;
  useEffect(() => {
    if (fase !== 'andando' || !vida) return undefined;
    const id = setTimeout(() => {
      const m = motorCarregado();
      const r = passo(trecho.current.anos);
      if (!r || !m) { setFase('desligado'); return; }
      if (r.viveu) trecho.current.anos++;
      if (r.parou) {
        const ate = m.idade(r.vida);
        setParada({ motivo: r.parou, de: trecho.current.de, ate, linhas: m.resumoDoTrecho57(r.vida, trecho.current.bio), texto: m.motivoEmPalavras57(r.parou, r.vida, r.aviso) });
        setFase(r.parou === 'morte' ? 'desligado' : 'parado');
      } else if (r.vida === vida) setFase('desligado');
    }, 0);
    return () => clearTimeout(id);
  }, [fase, vida, passo]);
  const andar = useCallback(() => {
    const m = motorCarregado();
    if (!vida || !m) return;
    trecho.current = { bio: vida.biografia.length, de: m.idade(vida), anos: 0 };
    setParada(null);
    setFase('andando');
  }, [vida]);
  const sair = useCallback(() => { setFase('desligado'); setParada(null); }, []);
  const parar = useCallback(() => {
    const m = motorCarregado();
    setFase(f => (f === 'andando' ? 'parado' : f));
    if (vida && m) setParada({ motivo: 'aviso', de: trecho.current.de, ate: m.idade(vida), linhas: m.resumoDoTrecho57(vida, trecho.current.bio), texto: 'Você parou o modo rápido.' });
  }, [vida]);
  return { fase, parada, andar, sair, parar };
}
export type Rapido57 = ReturnType<typeof useRapido57>;

/** O trecho desenhado: uma marca por ano andado, da idade em que saiu à idade em que parou. */
export function cenaDoTrecho57(p: Parada57): { marcas: number; de: number; ate: number } {
  return { marcas: Math.max(0, p.ate - p.de), de: p.de, ate: p.ate };
}

export function ResumoDoTrecho57({ parada }: { parada: Parada57 }) {
  const cena = cenaDoTrecho57(parada);
  const largura = 200;
  return (
    <div className="rapido57__resumo" data-parada57={parada.motivo} data-de57={cena.de} data-ate57={cena.ate}>
      <p className="rapido57__olho">Modo rápido · {cena.marcas === 0 ? `aos ${cena.ate} anos` : `dos ${cena.de} aos ${cena.ate} anos`}</p>
      <svg className="rapido57__trecho" viewBox={`0 0 ${largura + 20} 22`} role="img" aria-label={cena.marcas === 0 ? 'Nenhum ano andou neste trecho' : `${cena.marcas} ${cena.marcas === 1 ? 'ano andou' : 'anos andaram'} neste trecho`}>
        <line x1="10" y1="8" x2={largura + 10} y2="8" className="rapido57__linha" />
        {Array.from({ length: cena.marcas + 1 }, (_, k) => <circle key={k} cx={10 + (cena.marcas ? k * largura / cena.marcas : 0)} cy="8" r={k === cena.marcas ? 4 : 2.5} className={k === cena.marcas ? 'rapido57__ponto rapido57__ponto--agora' : 'rapido57__ponto'} data-ano57={cena.de + k} />)}
      </svg>
      <p className="rapido57__motivo"><strong>{parada.texto}</strong></p>
      {parada.linhas.length > 0
        ? <ul className="rapido57__linhas">{parada.linhas.map((l, k) => <li key={k}>{l}</li>)}</ul>
        : <p className="nota">Nada de novo entrou na sua história neste trecho.</p>}
    </div>
  );
}

/** Os botões do modo, dentro da barra de "Viver mais um ano" (que fica sempre à vista). */
export function BarraRapida57({ r, ocupado, idade }: { r: Rapido57; /** Há decisão ou resultado aberto: o modo espera. */ ocupado: boolean; idade: number }) {
  // VIDA 58 · item 25: o modo rápido mora colado em "Viver mais um ano"; o primeiro toque pergunta antes de andar.
  const [pede, setPede] = useState(false);
  if (r.fase === 'andando') return (
    <div className="rapido57 rapido57--andando" data-rapido57="andando" aria-live="polite">
      <span className="rapido57__andando">Andando sozinho… {idade} anos</span>
      <button type="button" className="botao botao--secundario rapido57__botao" onClick={r.parar}>Parar</button>
    </div>
  );
  if (r.fase === 'parado') return (
    <div className="rapido57 rapido57--parado" data-rapido57="parado">
      {r.parada && !ocupado && <ResumoDoTrecho57 parada={r.parada} />}
      <div className="rapido57__acoes">
        <button type="button" className="botao botao--principal rapido57__botao" onClick={r.andar} disabled={ocupado}>Seguir no modo rápido</button>
        <button type="button" className="botao botao--secundario rapido57__botao" onClick={r.sair}>Sair do modo rápido</button>
      </div>
      {ocupado && <p className="nota">Responda à decisão para seguir.</p>}
    </div>
  );
  if (pede) return (
    <div className="rapido57 rapido57--parado" data-rapido57="confirmar" role="group" aria-label="Ligar o modo rápido?">
      <p className="rapido57__motivo"><strong>Ligar o modo rápido?</strong> O jogo anda sozinho, ano a ano, até a próxima decisão que pesa. O que é pequeno se resolve pelo caminho mais comum.</p>
      <div className="rapido57__acoes">
        <button type="button" className="botao botao--principal rapido57__botao" onClick={() => { setPede(false); r.andar(); }} disabled={ocupado}>Ligar</button>
        <button type="button" className="botao botao--secundario rapido57__botao" onClick={() => setPede(false)}>Agora não</button>
      </div>
    </div>
  );
  return (
    <div className="rapido57" data-rapido57="desligado">
      <button type="button" className="rapido57__ligar" onClick={() => setPede(true)} disabled={ocupado} title="O jogo anda sozinho até a próxima decisão que pesa. O que é pequeno se resolve pelo caminho mais comum." aria-label="Modo rápido: até a próxima decisão que pesa"><span className="rapido57__curto">Modo rápido</span><span className="rapido57__longo">: até a próxima decisão que pesa</span></button>
    </div>
  );
}
