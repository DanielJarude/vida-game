/**
 * VIDA 41 · o plenário em semicírculo: as cadeiras de uma casa (o conselho do clube, a Câmara, o Senado, o STF), por
 * grupo, com a sua cadeira em destaque. Desenho puro (SVG), cores do tema.
 */
export interface Bancada41 { id: string; nome: string; cadeiras: number; cor: string; voce?: boolean }

export function Hemiciclo41({ bancadas, rotulo, legenda = true }: { bancadas: Bancada41[]; rotulo: string; legenda?: boolean }) {
  const total = Math.max(1, bancadas.reduce((s, b) => s + b.cadeiras, 0));
  // Fileiras: até ~600 cadeiras cabem em 10 fileiras; uma casa pequena (o STF, onze) fica num arco só.
  const fileiras = total <= 12 ? 1 : total <= 20 ? 2 : total <= 60 ? 4 : total <= 150 ? 6 : total <= 300 ? 8 : 10;
  const raio0 = 34, raio1 = 96;
  const pontos: { x: number; y: number }[] = [];
  const raios = fileiras === 1 ? [78] : Array.from({ length: fileiras }, (_, k) => raio0 + (raio1 - raio0) * (k / (fileiras - 1)));
  const somaR = raios.reduce((s, r) => s + r, 0);
  let resto = total;
  raios.forEach((r, k) => {
    const n = k === fileiras - 1 ? resto : Math.min(resto, Math.round(total * r / somaR));
    resto -= n;
    for (let i = 0; i < n; i++) {
      const a = Math.PI - (n === 1 ? Math.PI / 2 : (Math.PI * i) / (n - 1));
      pontos.push({ x: 100 + r * Math.cos(a), y: 104 - r * Math.sin(a) });
    }
  });
  // Ordem do semicírculo da esquerda para a direita, pelo ângulo.
  pontos.sort((p, q) => Math.atan2(104 - q.y, q.x - 100) - Math.atan2(104 - p.y, p.x - 100));
  const cores: { cor: string; voce: boolean }[] = [];
  for (const b of bancadas) for (let i = 0; i < b.cadeiras; i++) cores.push({ cor: b.cor, voce: !!b.voce && i === 0 });
  const r = Math.max(1.4, Math.min(4.2, 300 / total));
  return (
    <figure className="hemi41">
      <svg viewBox="0 0 200 110" role="img" aria-label={`${rotulo}: ${bancadas.map(b => `${b.nome}, ${b.cadeiras}`).join('; ')}`}>
        {pontos.map((p, i) => (
          <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={cores[i]?.voce ? r * 1.6 : r} fill={cores[i]?.cor ?? 'var(--neutro-3)'} stroke={cores[i]?.voce ? 'var(--tinta)' : 'none'} strokeWidth={cores[i]?.voce ? 0.8 : 0} />
        ))}
      </svg>
      {legenda && (
        <figcaption className="hemi41__legenda">
          {bancadas.filter(b => b.cadeiras > 0).map(b => <span key={b.id}><i style={{ background: b.cor }} />{b.nome} · {b.cadeiras}{b.voce ? ' (você)' : ''}</span>)}
        </figcaption>
      )}
    </figure>
  );
}
