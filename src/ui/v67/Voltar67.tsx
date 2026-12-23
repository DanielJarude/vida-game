/** VIDA 67 · a volta do jogo: o mesmo botão, no mesmo lugar (no alto, à esquerda), dizendo para onde volta. */
export function Voltar67({ rotulo, ir }: { rotulo: string; ir: () => void }) {
  return <button type="button" className="traj31__voltar" onClick={ir}><span aria-hidden="true">←</span> {rotulo}</button>;
}
