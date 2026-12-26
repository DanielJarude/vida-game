/**
 * VIDA 71 · o que os filmes seguem pagando a quem os dirigiu. Os direitos paravam no dia em que a pessoa mudava de trabalho;
 * agora saem da obra, a de agora ou a guardada em `passado55`.
 */
import type { Vida } from '../../tipos';
import { lancar } from '../../sistemas/extrato';
import { paisDaVida } from '../../mundo/vida';
import { salarioMinimoDoPais } from '../../mundo/economia';

export function rendaDasObras71(v: Vida, ano: number): void {
  const obras = [...(v.passado55?.obras ?? []), ...(v.obra53 ? [v.obra53] : [])];
  const rendas = obras.flatMap(o => o.feitos).filter(f => f.renda && f.ate && f.ate >= ano && f.ano < ano);
  const total = Math.round(salarioMinimoDoPais(paisDaVida(v)) * rendas.reduce((s, f) => s + (f.renda ?? 0), 0));
  if (total <= 0) return;
  v.financas.conta += total;
  lancar(v, rendas.length === 1 ? `Direitos: ${rendas[0].titulo}` : 'Direitos das obras', 'renda', total);
}
