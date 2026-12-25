import { useState } from 'react';
import type { ControleVida } from '../useVida';
import { lerEstante70 } from '../persistencia/estante70';
import { LivroDaVida70 } from '../v70/LivroDaVida70';
import { formatarDinheiroCurto } from '../../motor/mundo/moeda';

// PWA: as estatísticas vêm do controle (lidas pela persistência — IndexedDB ou localStorage), não direto do localStorage.
export function Vidas({ c }: { c: ControleVida }) {
  // VIDA 70: a estante, com os livros das vidas encerradas neste aparelho.
  const [livros] = useState(lerEstante70);
  const [aberto, setAberto] = useState<string | null>(null);
  const livro = livros.find(l => l.id === aberto);
  if (livro) return (
    <div className="vidas">
      <button type="button" className="botao botao--secundario" onClick={() => setAberto(null)}>← A estante</button>
      <LivroDaVida70 livro={livro} />
    </div>
  );
  const e = c.estatisticas ?? { vidasJogadas: 0, totalAnosVividos: 0, maiorIdade: 0, maiorPatrimonio: 0, historico: [] };
  return (
    <div className="vidas">
      <h1>Vidas passadas</h1>
      <p className="nota">{e.vidasJogadas} {e.vidasJogadas === 1 ? 'vida' : 'vidas'} · {e.totalAnosVividos} anos vividos · a mais longa chegou aos {e.maiorIdade}.</p>
      {/* VIDA 59: a lista é um registro, e diz isso (os nomes pareciam abrir alguma coisa e não abriam). */}
      <button type="button" className="botao botao--secundario" onClick={() => c.setTela('inicio')}>← Início</button>
      {livros.length > 0 && <>
        <h2>A estante</h2>
        <p className="nota">Os livros das últimas vidas encerradas neste aparelho (até doze). Toque num para ler.</p>
        <ul className="estante70">{livros.map(l => <li key={l.id}><button type="button" onClick={() => setAberto(l.id)}><span>{l.nome}</span><small>{l.anos}</small></button></li>)}</ul>
        <h2>O registro</h2>
      </>}
      {e.historico.length > 0 && <p className="nota" data-registro59>Um registro: de cada vida encerrada fica guardado só este resumo. A história inteira e o álbum existem enquanto a vida está aberta, e no link de "Compartilhar" da tela final.</p>}
      <ul className="vidas__lista">
        {e.historico.map(v => (
          <li key={v.id + v.ano}>
            <strong>{v.nome}</strong>
            <span>{v.idadeMorte} anos · {v.lugar}{v.profissao && v.profissao !== '—' ? ` · ${v.profissao}` : ''} · {v.causa} · deixou {formatarDinheiroCurto(v.patrimonio, v.pais ?? 'BR')}</span>
          </li>
        ))}
      </ul>
      <button type="button" className="botao botao--secundario" onClick={() => c.setTela('inicio')}>Voltar</button>
    </div>
  );
}
