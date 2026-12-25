/**
 * VIDA 38 · bloco 3 — memória de escolhas: as decisões que a própria pessoa tomou (entradas da biografia marcadas como
 * escolha), em ordem de tempo, com o ano de cada uma. Recolhida por padrão; não repete a Linha da Vida, só as escolhas.
 */
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';

export function escolhasDaVida(vida: Vida): { ano: number; texto: string }[] {
  return vida.biografia
    .filter(e => e.escolha)
    .map(e => ({ ano: anoDe(e.t), texto: e.texto }))
    .sort((a, b) => a.ano - b.ano);
}

export function MemoriaDeEscolhas({ vida, aberta }: { vida: Vida; /** VIDA 70: na Biografia, a lista é a página (sem recolher). */ aberta?: boolean }) {
  const escolhas = escolhasDaVida(vida);
  if (!escolhas.length) return aberta ? <p className="nota">Nenhuma escolha registrada ainda. As decisões que forem suas aparecem aqui, com o ano.</p> : null;
  if (aberta) return <ol className="memoria-escolhas__lista">{[...escolhas].reverse().map((e, k) => <li key={k}><span className="nota">{e.ano}</span> {e.texto}</li>)}</ol>;
  return (
    <details className="detalhes memoria-escolhas">
      <summary>Suas escolhas ({escolhas.length})</summary>
      <ol className="memoria-escolhas__lista">
        {escolhas.map((e, k) => <li key={k}><span className="nota">{e.ano}</span> {e.texto}</li>)}
      </ol>
    </details>
  );
}
