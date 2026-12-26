/** VIDA 71 · as duas casas: o estado e o que um botão diz, para o módulo dos filhos e o dos enteados. */
import type { Pessoa, Vida } from '../tipos';
import { dinheiro as fmt } from '../texto';
import { cap70, preco70 } from '../v70/efeitos70';
import type { Casas71, Ef71 } from './casasTipos71';

export const casasDe71 = (v: Vida): Casas71 => (v.casas71 ??= { desde: v.t, arcos: [], pares: {}, casos: [], diario: [], antigos: [] });
export const anotar71 = (v: Vida, texto: string, ex?: string): void => { const s = casasDe71(v); s.diario = [{ t: v.t, texto, ...(ex ? { ex } : {}) }, ...s.diario].slice(0, 14); };

export interface CasoNaTela71 { id: string; f: Pessoa; ex?: Pessoa; titulo: string; texto: string; opcoes: { id: string; rotulo: string; efeito: string; custo: number }[] }
const FALA_X: Record<NonNullable<Ef71['x']>, string> = {
  mais_la: 'uma noite a mais lá', menos_la: 'uma noite a menos lá', juntar: 'a semana muda, com menos trocas', mora_la: 'passa a morar lá', mora_ca: 'passa a morar aqui',
  bicho_vai: 'o bicho troca de casa junto', quita: 'os meses atrasados são pagos', folha: 'o valor passa a vir descontado do salário', quarto: 'ganha um canto', vai_embora: 'deixa a sua casa'
};
/** O que um botão faz, em palavras: o mesmo `Ef71` que a escolha aplica. */
export function dizer71(v: Vida, e: Ef71, n: { f: string; ex?: string; par?: string; seu?: string }): string {
  const out: string[] = [];
  if (e.custo) out.push(`custa ${fmt(preco70(v, e.custo))}`);
  if (e.x) out.push(FALA_X[e.x]);
  if (e.f) out.push(`${n.f} fica ${e.f > 0 ? 'melhor' : 'pior'}`);
  if (e.todos) out.push(`as crianças ficam ${e.todos > 0 ? 'melhor' : 'pior'}`);
  if (e.tom && n.ex) out.push(`o clima com ${n.ex} ${e.tom > 0 ? 'melhora' : 'piora'}`);
  if (e.laco) out.push(`o seu laço com ${n.f} ${e.laco > 0 ? 'cresce' : 'cai'}`);
  if (e.par && n.par) out.push(`o laço com ${n.par} ${e.par > 0 ? 'cresce' : 'cai'}`);
  if (e.seu && n.seu) out.push(`o laço com ${n.seu} ${e.seu > 0 ? 'cresce' : 'cai'}`);
  if (e.estresse) out.push(`o seu estresse ${e.estresse > 0 ? 'sobe' : 'cai'} ${Math.abs(e.estresse)}`);
  if (e.feliz) out.push(`o seu ânimo ${e.feliz > 0 ? 'sobe' : 'cai'} ${Math.abs(e.feliz)}`);
  return out.length ? `${cap70(out.join('; '))}.` : 'Nada muda agora.';
}
