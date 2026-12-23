/**
 * VIDA 34 · A NAVEGAÇÃO DENTRO DE UM TIME. As seções de um clube, de um time de quadra ou de uma organização de e-sports
 * em grupos com nome (Visão geral · Time · Competição · Gestão), numa barra de abas de verdade — sublinhada, rolável no
 * celular — e não mais uma fileira de pílulas iguais às dos filtros. A sub-navegação (as abas de uma line) tem um estilo
 * próprio, mais leve, para não se confundir com a de cima.
 */
import { Voltar67 } from '../../v67/Voltar67';
import { Abas67 } from '../../v67/Abas67';
import type { ReactNode } from 'react';
import './nav34.css';

export interface ItemNav34<T extends string> {
  id: T;
  rotulo: string;
  /** O grupo da seção (o nome aparece em cima do grupo). */
  grupo?: string;
  /** Um número a destacar (assuntos na mesa, contratos acabando...). */
  conta?: number;
  /** Um selo antes do rótulo (a sigla do jogo de uma line). */
  selo?: string;
}

export function NavTime34<T extends string>({ itens, atual, mudar, rotulo, sub }: { itens: ItemNav34<T>[]; atual: T; mudar: (id: T) => void; rotulo: string; sub?: boolean }) {
  return <Abas67 rotulo={rotulo} nivel={sub ? 3 : 2} itens={itens} atual={atual} aoMudar={mudar} />;
}

/** A trilha de volta: "← Esporte › Nome do time", com os outros times do dono para trocar sem voltar. */
export function Trilha34({ voltar, onde, outros }: { voltar: () => void; onde: ReactNode; outros?: ReactNode }) {
  return (
    <div className="trilha34">
      <Voltar67 rotulo="Todos os times" ir={voltar} />
      <span className="trilha34__onde" aria-hidden="true">›</span>
      <span className="trilha34__atual">{onde}</span>
      {outros && <span className="trilha34__outros">{outros}</span>}
    </div>
  );
}
