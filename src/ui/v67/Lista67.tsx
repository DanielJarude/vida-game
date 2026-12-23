/** VIDA 67 · uma lista longa começa curta: os primeiros à vista e um botão que diz quantos faltam. */
import { useState, type ReactNode } from 'react';
export function Lista67<T>({ itens, de = 8, nome, children }: { itens: T[]; de?: number; /** "ofertas", "caminhos" */ nome: string; children: (visiveis: T[]) => ReactNode }) {
  const [tudo, setTudo] = useState(false);
  const faltam = itens.length - de;
  const curta = !tudo && faltam > 2;
  return <>{children(curta ? itens.slice(0, de) : itens)}{curta && <button type="button" className="botao botao--secundario lista67__mais" onClick={() => setTudo(true)}>{`Mostrar mais ${faltam} ${nome}`}</button>}</>;
}
