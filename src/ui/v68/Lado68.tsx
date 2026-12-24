/**
 * VIDA 68 · A COLUNA DO LADO: "Viver mais um ano" e um resumo curto da área. No computador fica presa à direita; no
 * celular, o resumo vai para o fim da página e o botão continua preso embaixo. O resumo só lê o estado.
 */
import { lazy, Suspense, type ReactNode } from 'react';
import type { Vida } from '../../motor/tipos';
import { idade, idadePessoa } from '../../motor/nucleo';
import { balanco } from '../../motor/sistemas/dinheiro';
import { dinheiroCurto } from '../leituraMaterial';
import { etiqueta } from '../leitura';
import { Retrato } from '../avatar/Retrato';
import { pessoasQueImportam } from '../jogo/RetratoDaVida';
import { StatusDaVida31 } from '../v31/StatusDaVida31';
import type { Aba, Area } from '../navegacao';
import './v68.css';

const NoBolso68 = lazy(() => import('./NoBolso68'));

export function QuemImporta68({ vida, abrirPessoa }: { vida: Vida; abrirPessoa: (id: string) => void }) {
  const gente = idade(vida) >= 3 ? pessoasQueImportam(vida) : [];
  if (!gente.length) return null;
  return (
    <section className="lado68__bloco" aria-label="Quem mais importa">
      <h2>Quem mais importa</h2>
      <ul className="gente68">
        {gente.map(({ p, vin }) => (
          <li key={p.id}>
            <button type="button" onClick={() => abrirPessoa(p.id)}>
              <Retrato visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.pet?.semente ?? p.id} tamanho={36} rotulo={p.nome} especie={p.especie} porte={p.pet?.porte} />
              <span><b>{p.nome}</b><small>{etiqueta(vida, p, vin)}</small></span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function OQueESeu68({ vida, irPara, noPatrimonio }: { vida: Vida; irPara: (a: Aba) => void; noPatrimonio: boolean }) {
  const b = balanco(vida);
  return (
    <section className="lado68__bloco" aria-label="O que é seu">
      <h2>O que é seu</h2>
      <table className="conta68-tabela"><tbody>
        <tr><th scope="row">Na conta</th><td>{dinheiroCurto(vida.financas.conta)}</td></tr>
        <tr><th scope="row">Dívidas</th><td className={b.obrigacoes > 0 ? 'ruim68' : undefined}>{b.obrigacoes > 0 ? dinheiroCurto(b.obrigacoes) : 'nenhuma'}</td></tr>
        <tr className="total68"><th scope="row">Patrimônio</th><td>{dinheiroCurto(b.liquido)}</td></tr>
      </tbody></table>
      {!noPatrimonio && <button type="button" className="botao botao--secundario" onClick={() => irPara('pertences')}>Abrir Patrimônio</button>}
    </section>
  );
}

export function Lado68({ vida, area, secao, irPara, abrirPessoa, hoje, children }: {
  vida: Vida; area: Area; secao?: string; irPara: (a: Aba) => void; abrirPessoa: (id: string) => void;
  /** O que o Hoje põe ao lado (em casa, em andamento, o Horizonte). */
  hoje?: ReactNode;
  /** "Viver mais um ano" e o modo rápido. */
  children: ReactNode;
}) {
  const i = idade(vida);
  return (
    <aside className={`lado68 lado68--${area}`} aria-label="Resumo e avançar o tempo">
      <div className="lado68__resumo">
        {area === 'linha' && <><QuemImporta68 vida={vida} abrirPessoa={abrirPessoa} />{hoje}</>}
        {area === 'voce' && <QuemImporta68 vida={vida} abrirPessoa={abrirPessoa} />}
        {area === 'vida' && i >= 12 && <OQueESeu68 vida={vida} irPara={irPara} noPatrimonio={secao === 'pertences'} />}
        {area === 'caminhos' && vida.trabalho.atual && <Suspense fallback={null}><NoBolso68 vida={vida} /></Suspense>}
        {(area === 'pessoas' || area === 'tempo' || (area === 'caminhos' && !vida.trabalho.atual) || (area === 'vida' && i < 12)) && (
          <section className="lado68__bloco" aria-label="Como você está"><h2>Como você está</h2><StatusDaVida31 vida={vida} irPara={irPara} /></section>
        )}
      </div>
      {children}
    </aside>
  );
}
