/**
 * VIDA 57 · a conta única aberta em linhas: de onde vem o patrimônio (parte por parte, com o lugar onde se mexe em cada
 * uma), o que se deve, e o que anda ao lado sem ser seu (o caixa da empresa, a fortuna da família). É o mesmo número de
 * "Patrimônio" logo acima, da tela final e da partilha (`motor/v57/dinheiro/contas57`).
 */
import type { Vida } from '../../motor/tipos';
import { contas57, gruposDasContas57 } from '../../motor/v57/dinheiro/contas57';
import { dinheiroCurto } from '../leituraMaterial';
import './contas57.css';

export function Contas57({ vida }: { vida: Vida }) {
  const c = contas57(vida);
  const grupos = gruposDasContas57(c);
  if (!grupos.length && !c.dividas.length && !c.aoLado.length) return null;
  return (
    <details className="contas57">
      <summary>De onde vem o patrimônio</summary>
      <table className="contas57__tabela">
        <tbody>
          {grupos.map(g => g.partes.length === 1
            ? <tr key={g.grupo}><th scope="row">{g.partes[0].nome}<small>{g.partes[0].onde}</small></th><td>{dinheiroCurto(g.valor)}</td></tr>
            : [
              <tr key={g.grupo} className="contas57__grupo"><th scope="row">{g.nome}</th><td>{dinheiroCurto(g.valor)}</td></tr>,
              ...g.partes.map(p => <tr key={p.id} className="contas57__parte"><th scope="row">{p.nome}<small>{p.onde}</small></th><td>{dinheiroCurto(p.valor)}</td></tr>)
            ])}
          {c.dividas.map(d => <tr key={d.nome} className="contas57__divida"><th scope="row">{d.nome}</th><td>− {dinheiroCurto(d.valor)}</td></tr>)}
          <tr className="contas57__total"><th scope="row">Patrimônio</th><td>{c.liquido < 0 ? '− ' : ''}{dinheiroCurto(Math.abs(c.liquido))}</td></tr>
        </tbody>
      </table>
      {c.aoLado.length > 0 && (
        <div className="contas57__lado">
          <span className="rotulo-pequeno">Ao lado, sem ser seu</span>
          {c.aoLado.map(a => <p key={a.id} className="nota"><strong>{a.nome}</strong> ({a.etiqueta}): {a.valor < 0 ? '− ' : ''}{dinheiroCurto(Math.abs(a.valor))}. {a.nota}</p>)}
        </div>
      )}
    </details>
  );
}
