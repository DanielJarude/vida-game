/**
 * VIDA 69 · CADA UM LEMBRA DO SEU JEITO. A história de vocês (`Vinculo.historia`) guarda o fato. A outra pessoa guarda a
 * versão dela, que vem do jeito que ela tem (o rancoroso, o carinhoso, o reservado) e de quem errou naquele dia. Falar do
 * assunto muda a relação: ouvir o lado dela aproxima; insistir no seu pode dar certo ou reabrir a briga.
 *
 * Nada é inventado sobre o fato: a versão só fala de como a pessoa viveu aquilo. Estado: `v.lembrancas69` (opcional).
 */
import type { Marco, Pessoa, TipoMarco, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { idade, idadePessoa, lembrarCom } from '../nucleo';
import { flex } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { tem } from '../sistemas/jeito';

export type Como69 = 'ouvir' | 'insistir' | 'quieto';
export type Lembrancas69 = Record<string, { como: Como69; t: number; bem?: boolean }>;
export type OpLembrar69 = { o: 'lembrar69'; pessoa: string; quando: number; como: Como69 };

const RUINS: TipoMarco[] = ['conflito', 'traicao', 'abandono', 'promessa_quebrada'];
const BONS: TipoMarco[] = ['reconciliacao', 'apoio'];
const chave = (id: string, t: number) => `${id}:${t}`;

/** De quem foi o erro, pela frase do fato: seu, dela ou dos dois. */
function deQuem(m: Marco): 'eu' | 'ela' | 'dois' {
  if (/^(Vocês|Brigaram|Discutiram|Pararam|Se )/.test(m.texto)) return 'dois';
  return /^Você(?=\s|$)/.test(m.texto) ? 'eu' : 'ela';
}

/** O que a pessoa conta sobre aquele dia. Estável: a mesma pessoa conta sempre a mesma versão. */
export function versaoDela69(v: Vida, p: Pessoa, m: Marco): string {
  const r = rngDe(v.id, 'lembranca69', p.id, m.t);
  const duro = tem(p, 'rancoroso') || tem(p, 'temperamental') || p.temperamento.afabilidade < -0.25;
  const doce = tem(p, 'carinhoso') || tem(p, 'paciente') || p.temperamento.afabilidade > 0.3;
  const um = (...xs: string[]) => r.pick(xs);
  if (m.tipo && BONS.includes(m.tipo)) {
    return doce ? um('Você diz que não foi nada. Para mim, foi o que segurou aquele ano.', 'Eu nunca agradeci direito. Lembro até da roupa que você usava.')
      : duro ? um('Lembro. E lembro também do que tinha acontecido antes.', 'Foi bom, mas quem deu o primeiro passo fui eu.')
        : um('Engraçado, eu lembro que a ideia foi minha.', 'Para você foi um dia comum. Para mim, não.');
  }
  switch (deQuem(m)) {
    case 'eu': return duro ? um('Disso eu lembro bem. O pedido de desculpas eu ainda espero.', 'Você conta como se fosse pequeno. Não foi.')
      : doce ? um('Doeu, mas eu sei que aquele ano estava difícil para você.', 'Eu já perdoei. Só não esqueci.')
        : um('Para você foi um dia. Para mim, durou meses.', 'Eu esperava que você viesse falar comigo. Não veio.');
    case 'ela': return duro ? um('Não foi bem assim. Eu tinha os meus motivos, e você nem perguntou.', 'Você só conta a parte em que eu errei.')
      : doce ? um('Eu errei, e penso nisso até hoje.', 'Eu quis explicar na época e não achei as palavras.')
        : um('Eu tentei explicar. Você lembra só do resultado.', 'Naquele dia eu achei que estava fazendo o certo.');
    default: return duro ? um('Quem levantou a voz primeiro foi você.', 'Eu não disse nem metade do que você conta.')
      : doce ? um('Nem lembro quem começou. Lembro do silêncio depois.', 'Eu quis ligar no dia seguinte. Fiquei com vergonha.')
        : um('Eu saí dali achando que você não ia mais me procurar.', 'Para mim, a briga era sobre outra coisa.');
  }
}

export interface Lembranca69 { t: number; fato: string; dela: string; bom: boolean; feita?: Lembrancas69[string] }

/** As lembranças de que dá para falar com esta pessoa: o que pesou e já tem dois anos. As mais fortes primeiro. */
export function lembrancasCom69(v: Vida, id: string): Lembranca69[] {
  const p = v.pessoas[id], vin = v.vinculos[id];
  if (!p?.vivo || p.especie || !vin || idade(v) < 12 || idadePessoa(v, p) < 10) return [];
  const vistos = new Set<number>();
  return vin.historia
    .filter(m => m.tipo && (RUINS.includes(m.tipo) || BONS.includes(m.tipo)) && v.t - m.t >= 24 && idadePessoa(v, p) - (v.t - m.t) / 12 >= 6)
    .sort((a, b) => (b.peso ?? 1) - (a.peso ?? 1) || b.t - a.t)
    .filter(m => !vistos.has(m.t) && !!vistos.add(m.t))
    .slice(0, 4)
    .map(m => ({ t: m.t, fato: m.texto, dela: versaoDela69(v, p, m), bom: BONS.includes(m.tipo!), feita: v.lembrancas69?.[chave(id, m.t)] }));
}

/** A chance de a pessoa aceitar o seu lado. */
export const chanceDeInsistir69 = (v: Vida, p: Pessoa): number =>
  clamp(0.45 + p.temperamento.afabilidade * 0.25 + p.temperamento.estabilidade * 0.1 + ((v.vinculos[p.id]?.confianca ?? 50) - 50) / 250 - (tem(p, 'rancoroso') ? 0.15 : 0), 0.1, 0.85);

export function dispLembrar69(v: Vida, op: OpLembrar69): Veredito {
  const p = v.pessoas[op.pessoa];
  const l = p && lembrancasCom69(v, op.pessoa).find(x => x.t === op.quando);
  if (!p || !l) return bloqueio('impossivel', 'Não há essa lembrança com essa pessoa.');
  if (l.feita) return bloqueio('incompativel', 'Vocês já falaram disso.');
  if (v.vinculos[p.id].ruptura) return bloqueio('incompativel', 'Vocês não estão se falando.');
  if (v.fatos[`lembrar69:${p.id}`] === v.t) return bloqueio('incompativel', 'Uma conversa dessas por ano já basta.');
  return op.como === 'insistir' ? { grau: 'improvavel', chance: chanceDeInsistir69(v, p) } : PERMITIDO;
}

export function fazerLembrar69(v: Vida, op: OpLembrar69): string {
  const p = v.pessoas[op.pessoa], vin = v.vinculos[op.pessoa];
  const l = lembrancasCom69(v, op.pessoa).find(x => x.t === op.quando)!;
  const guardar = (bem?: boolean) => { (v.lembrancas69 ??= {})[chave(p.id, op.quando)] = { como: op.como, t: v.t, ...(bem === undefined ? {} : { bem }) }; };
  v.fatos[`lembrar69:${p.id}`] = v.t;
  vin.tUltimoContato = v.t;
  const ele = flex(p.genero, 'ele', 'ela', 'elu');
  if (op.como === 'quieto') { guardar(); return `Você ouviu, e deixou por isso. ${p.nome} mudou de assunto.`; }
  if (op.como === 'ouvir') {
    guardar(true);
    vin.tensao = clamp(vin.tensao - (tem(p, 'rancoroso') ? 6 : 12));
    vin.confianca = clamp(vin.confianca + 6);
    vin.proximidade = clamp(vin.proximidade + 3);
    lembrarCom(v, p.id, l.bom ? 'Lembraram juntos de um dia bom, cada um do seu lado.' : 'Você ouviu o outro lado de uma história antiga.', 'reconciliacao', 2);
    return l.bom ? `Vocês contaram a mesma história duas vezes, e as duas eram boas.` : `Você ouviu até o fim. ${p.nome} não esperava, e ${ele} falou mais baixo depois disso.`;
  }
  const bem = rngDe(v.id, 'insistir69', p.id, op.quando).chance(chanceDeInsistir69(v, p));
  guardar(bem);
  if (bem) { vin.confianca = clamp(vin.confianca + 3); vin.tensao = clamp(vin.tensao - 4); return `${p.nome} pensou um pouco: “Pode ser que tenha sido assim.” Agora vocês contam parecido.`; }
  vin.tensao = clamp(vin.tensao + 9);
  lembrarCom(v, p.id, 'Discutiram sobre como uma história antiga aconteceu.', 'conflito', 1);
  return `${p.nome} balançou a cabeça: “Você sempre faz isso.” A história velha virou uma discussão nova.`;
}
registrarExtra38(['lembrar69'], dispLembrar69 as never, fazerLembrar69 as never);
