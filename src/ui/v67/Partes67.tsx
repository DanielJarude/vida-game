/**
 * VIDA 67 · AS PARTES DE UMA SEÇÃO (as abas de segundo nível). A tela diz as partes e a que abre primeiro; a parte
 * aberta mora no Jogo (`Partes67Contexto`), entra no histórico e pode ser pedida por um destino (`Lugar.sub`).
 * Sem o Jogo em volta (uma tela sozinha, um teste), a parte aberta mora na própria tela.
 */
import { createContext, useContext, useState, type ReactNode } from 'react';
import { Abas67, Dentro67, useDentro67 } from './Abas67';
import { Seguir67 } from './Seguir67';

export interface Partes67Estado { partes: Record<string, string>; mudar: (chave: string, parte: string) => void }
export const Partes67Contexto = createContext<Partes67Estado | null>(null);

/** A parte aberta de uma seção: a escolhida, se ainda existir; senão, a que o estado da vida pede (`padrao`). */
export function useParte67<T extends string>(chave: string, padrao: T, validas: readonly T[]): [T, (p: T) => void] {
  const c = useContext(Partes67Contexto);
  const [local, setLocal] = useState<string | undefined>(undefined);
  const pedida = (c ? c.partes[chave] : local) as T | undefined;
  const atual = pedida && validas.includes(pedida) ? pedida : validas.includes(padrao) ? padrao : validas[0];
  return [atual, p => (c ? c.mudar(chave, p) : setLocal(p))];
}

export interface Parte67<T extends string> { id: T; rotulo: string; oque?: string; conta?: number; ver: () => ReactNode }

/** As abas e o painel aberto. Uma parte só não vira aba. */
export function Partes67<T extends string>({ chave, rotulo, partes, padrao, nivel = 2 }: { chave: string; rotulo: string; partes: Parte67<T>[]; padrao: T; nivel?: 2 | 3 }) {
  const [atual, mudar] = useParte67<T>(chave, padrao, partes.map(p => p.id));
  const dentro = useDentro67();
  const aberta = partes.find(p => p.id === atual);
  if (!aberta) return null;
  if (partes.length === 1) return <>{aberta.ver()}</>;
  return (
    <>
      <Abas67 nivel={nivel} rotulo={rotulo} itens={partes} atual={atual} aoMudar={mudar} idAba={id => `${chave}67-aba-${id}`} idPainel={id => `${chave}67-${id}`} />
      <div role="tabpanel" id={`${chave}67-${atual}`} aria-labelledby={`${chave}67-aba-${atual}`} data-parte67={atual}><Dentro67>{aberta.ver()}</Dentro67></div>
      {nivel === 2 && !dentro && <Seguir67 itens={partes} atual={atual} aoMudar={mudar} />}
    </>
  );
}
