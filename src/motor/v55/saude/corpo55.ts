/**
 * VIDA 55 · O CORPO CONTA A VIDA: o exame diz o que o corpo mostra, e a morte tem ligação com o que a pessoa viveu.
 *
 *   leituraDoExame55     o check-up lia só doenças com nome; a saúde em 32 ouvia "tudo certo". Agora o exame fala da saúde de hoje.
 *   causaPelaVida55      com o corpo gasto, a causa vem do que o gastou (a briga, a bebida, o cigarro, a droga), não de uma lista.
 *   porqueDaMorte55      a frase que liga a causa à vida, na última linha da história.
 * Só lê a vida. O risco de morrer não muda aqui (continua em `sistemas/corpo`): muda a causa dita, com sorteio derivado.
 */
import type { Vida } from '../../tipos';
import { idade } from '../../nucleo';
import { rngDe } from '../../rng';
import { listaNatural } from '../../texto';

/** O que mais pesa no corpo hoje, em palavras. */
export function oQuePesa55(v: Vida): string[] {
  const h = v.corpo.habitos, c = v.corpo.condicoes, x: string[] = [];
  if (h.fuma) x.push('o cigarro');
  if (h.bebe === 'muito') x.push('a bebida');
  if (c.some(k => k.id === 'hipertensao' && k.diagnosticada !== false)) x.push('a pressão alta');
  if (c.some(k => k.id === 'diabetes' && k.diagnosticada !== false)) x.push('o diabetes');
  if ((v.fatos['lesoes_total'] ?? 0) >= 4) x.push('as lesões acumuladas');
  if (h.sedentario) x.push('a falta de movimento');
  if (v.mente.estresse >= 70) x.push('o estresse');
  if (idade(v) >= 70) x.push('a idade');
  return x;
}

/** O resultado do exame de rotina de quem não tem doença sem nome nem está no limite de uma. */
export function leituraDoExame55(v: Vida): string {
  const s = v.corpo.saude;
  if (s >= 60) return 'Tudo em ordem, disse o médico, por enquanto.';
  const pesa = oQuePesa55(v).slice(0, 3);
  const porque = pesa.length ? ` O que mais pesa: ${listaNatural(pesa)}.` : '';
  if (s >= 40) return `Nenhuma doença nova, mas os números vieram piores que os da sua idade.${porque} O médico pediu mudança de hábito e retorno em seis meses.`;
  return `Nenhuma doença nova, e mesmo assim o médico não sorriu: o corpo está fraco para a sua idade.${porque} Saiu com uma lista de remédios, outra de consultas e a data da volta marcada.`;
}

/** A causa que a própria vida explica, quando o corpo já estava gasto. Ausente: vale a causa comum. */
export function causaPelaVida55(v: Vida, comum: string): string | undefined {
  if (v.corpo.saude >= 40 || /violência|acidente|câncer|combate/.test(comum)) return undefined;
  const h = v.corpo.habitos;
  const drogas = v.dependencias14?.lista?.drogas;
  const op: [string, number][] = [];
  if (h.bebe === 'muito') op.push(['cirrose', 3]);
  if (h.fuma) op.push(['enfisema', 2], ['câncer de pulmão', 2]);
  if ((v.fatos['lesoes_total'] ?? 0) >= 6) op.push(['complicações de lesões antigas', 3]);
  if (drogas && drogas.nivel >= 50 && drogas.limpoDesde === undefined) op.push(['overdose', 3]);
  if (!op.length) return undefined;
  const r = rngDe(v.id, 'causa55', v.t);
  return r.chance(0.65) ? r.weighted(op, o => o[1])![0] : undefined;
}

/** A ligação entre a causa e a vida vivida (ou nada, quando a morte não tem história antes dela). */
export function porqueDaMorte55(v: Vida, causa: string): string {
  if (/violência|acidente|combate|guerra|confronto|dormindo/.test(causa)) return '';
  const lesoes = v.fatos['lesoes_total'] ?? 0;
  if (causa === 'cirrose') return 'Foram anos de bebida, e o fígado guardou a conta.';
  if (causa === 'enfisema' || causa === 'câncer de pulmão') return 'O cigarro vinha de longe.';
  if (causa === 'overdose') return 'A droga tinha entrado na vida anos antes e nunca saiu de vez.';
  if (causa === 'complicações de lesões antigas') return `O corpo somava ${lesoes} lesões, e as antigas nunca fecharam direito.`;
  const cronica = v.corpo.condicoes.find(c => c.cronica && c.diagnosticada !== false && c.id !== 'lesao');
  if (cronica && (/rim|renal|AVC|infarto|diabetes/.test(causa))) return `Convivia com ${cronica.nome} desde ${Math.floor((cronica.tDiagnostico ?? cronica.tInicio) / 12)}.`;
  if (v.corpo.saude < 35) { const p = oQuePesa55(v).filter(x => x !== 'a idade').slice(0, 2); return p.length ? `A saúde já vinha caindo havia anos: ${listaNatural(p)}.` : 'A saúde já vinha caindo havia anos.'; }
  return '';
}
