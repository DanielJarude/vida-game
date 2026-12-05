/**
 * VIDA 40 — escolher o corte e a barba VENDO: cada opção é o próprio rosto com aquele estilo (não uma lista de nomes),
 * com filtros simples (curtos, longos, presos e trançados; barbas, bigodes). Um grupo de opções acessível: cada opção é
 * um "radio" com o nome, e a escolhida fica marcada.
 */
import { useState, type ReactNode } from 'react';

export interface OpcaoDeEstilo40 { id: string; nome: string; grupo?: string }

export function GaleriaDeEstilos40({ rotulo, opcoes, valor, aoEscolher, desenhar, grupos }: {
  rotulo: string;
  opcoes: OpcaoDeEstilo40[];
  valor: string;
  aoEscolher: (id: string) => void;
  desenhar: (id: string) => ReactNode;
  grupos?: { id: string; rotulo: string }[];
}) {
  const [grupo, setGrupo] = useState<string>('todos');
  const visiveis = grupo === 'todos' ? opcoes : opcoes.filter(o => o.grupo === grupo || o.id === valor);
  const atual = opcoes.find(o => o.id === valor);
  return (
    <div className="galeria40">
      <div className="galeria40__cabeca">
        <span className="campo__rotulo">{rotulo}</span>
        <span className="galeria40__atual">{atual?.nome ?? ''}</span>
      </div>
      {grupos && grupos.length > 1 && (
        <div className="galeria40__filtros" role="group" aria-label={`Filtrar: ${rotulo.toLowerCase()}`}>
          {[{ id: 'todos', rotulo: 'Todos' }, ...grupos].map(g => (
            <button key={g.id} type="button" className={`galeria40__filtro${grupo === g.id ? ' galeria40__filtro--atual' : ''}`} aria-pressed={grupo === g.id} onClick={() => setGrupo(g.id)}>{g.rotulo}</button>
          ))}
        </div>
      )}
      <div className="galeria40__grade" role="radiogroup" aria-label={rotulo}>
        {visiveis.map(o => (
          <button key={o.id} type="button" role="radio" aria-checked={o.id === valor} aria-label={o.nome} title={o.nome}
            className={`galeria40__opcao${o.id === valor ? ' galeria40__opcao--atual' : ''}`} onClick={() => aoEscolher(o.id)}>
            <span className="galeria40__desenho" aria-hidden="true">{desenhar(o.id)}</span>
            <span className="galeria40__nome" aria-hidden="true">{o.nome}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
