/** REWORK 12 · 10.2: antes de uma compra grande, o que ela custa todo mês, o que muda já e o que pode dar errado — sem prometer retorno. */
export function AntesDeDecidir({ linhas }: { linhas: { rotulo: string; texto: string }[] }) {
  if (!linhas.length) return null;
  return (
    <div className="antes-de-decidir" role="group" aria-label="Antes de decidir">
      <p className="rotulo-pequeno">Antes de decidir</p>
      <dl>{linhas.map(l => <div key={l.rotulo}><dt>{l.rotulo}</dt><dd>{l.texto}</dd></div>)}</dl>
    </div>
  );
}
