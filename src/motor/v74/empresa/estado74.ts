/** VIDA 74: o que o save guarda do ecossistema de uma empresa (só números, ids e as últimas histórias). */
export interface Gente74 {
  /** O id da pessoa de verdade (negócio de dono) ou um id próprio (empresa do patrimônio). */
  id: string; nome?: string; gen?: 'masculino' | 'feminino'; idade?: number; papel?: number;
  t0: number; persona: number; an: number; conv: number; sabe: number[]; realizou?: boolean;
}
export interface MomentoVida74 { i: number; q: string; m?: string; r?: string }
export interface Prep74 { ano: number; sit: string[]; of: Record<string, number[]>; tar: number[]; ges: number[]; vida: MomentoVida74[] }
export interface Est74 {
  ano0: number;
  /** As obras feitas. */
  o: string[];
  /** O que já saiu de cada lista (posições). */
  u: Record<string, number[]>;
  /** O que já foi feito, e em que ano. */
  f: Record<string, number>;
  g: Gente74[];
  /** Situações que voltam. */
  volta: { id: string; ano: number }[];
  livro: { ano: number; tit: string; res: string }[];
  renda: number;
  ganho?: { ano: number; mov: number; rep: number; qual: number; cx: number };
  prep?: Prep74;
}
