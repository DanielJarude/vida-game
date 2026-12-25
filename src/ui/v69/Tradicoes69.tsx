/** VIDA 69 · as tradições de família, em Pessoas: quem cuida, quem aparece, a quem ensinar e quem já levou para a própria casa. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { aMesa69, aprendizes69, forcaEmPalavras69, nomeDaTradicao69, TRADICOES69, tradicoesFindas69, tradicoesVivas69, type TipoTradicao69 } from '../../motor/v69/tradicoes69';
import { BotaoAcao, Secao } from '../comum';
import './v69.css';

const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'tradicao69', ...x } } as Acao);
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

export function Tradicoes69({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [comecar, setComecar] = useState(false);
  const vivas = tradicoesVivas69(vida), findas = tradicoesFindas69(vida), gente = aMesa69(vida);
  const novas = idade(vida) >= 18 && vivas.filter(t => t.dona === 'eu').length < 2 ? (Object.keys(TRADICOES69) as TipoTradicao69[]).filter(id => !vivas.some(t => t.id === id)) : [];
  if (!vivas.length && !findas.length && (!novas.length || !gente.length)) return null;
  return (
    <Secao titulo="Tradições da família" recolhivel aberta={vivas.length > 0}>
      <div className="trad69">
        {vivas.map(t => {
          const minha = t.dona === 'eu', dona = vida.pessoas[t.dona]?.nome;
          return (
            <article key={t.id} className="trad69__uma" data-tradicao={t.id}>
              <h3>{cap(nomeDaTradicao69(t))}</h3>
              <p>{TRADICOES69[t.id].sobre}</p>
              <p className="nota">{minha ? 'Você cuida' : `${dona} cuida`} · {forcaEmPalavras69(t.forca)}{t.geracoes > 1 ? ` · na família há ${t.geracoes} gerações` : ''}{minha && t.de && t.id !== 'receita' ? ` · começou com ${t.de}` : ''}</p>
              <meter min={0} max={100} value={t.forca} aria-label="Força da tradição" />
              {minha && <p className="nota">{gente.length ? `Este ano: ${gente.slice(0, 5).map(p => p.nome).join(', ')}${gente.length > 5 ? ` e mais ${gente.length - 5}` : ''}.` : 'Ninguém da família está por perto. Assim ela acaba.'}</p>}
              {t.levaram.length > 0 && <p className="nota">Já faz na própria casa: {t.levaram.map(id => vida.pessoas[id]?.nome).filter(Boolean).join(', ')}.</p>}
              {!minha && !t.sabem.includes('eu') && <p className="nota">Se {dona} partir sem ensinar a ninguém, acaba.</p>}
              <div className="grupo-acoes grupo-acoes--linha">
                {minha ? <>
                  <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'chamar', id: t.id })} variante="secundario">Chamar todos</BotaoAcao>
                  {aprendizes69(vida, t).slice(0, 4).map(p => <BotaoAcao key={p.id} vida={vida} agir={agir} acao={op({ acao: 'ensinar', id: t.id, pessoa: p.id })} variante="secundario">{`Ensinar a ${p.nome}`}</BotaoAcao>)}
                  <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'parar', id: t.id })} variante="discreto">Parar</BotaoAcao>
                </> : t.sabem.includes('eu') ? <p className="nota">Você já aprendeu.</p> : <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'aprender', id: t.id })} variante="principal">{`Aprender com ${dona}`}</BotaoAcao>}
              </div>
            </article>
          );
        })}
        {novas.length > 0 && gente.length > 0 && (comecar || !vivas.length
          ? <div className="opcoes68">{novas.map(id => <BotaoAcao key={id} vida={vida} agir={agir} acao={op({ acao: 'comecar', id })} aoAgir={() => setComecar(false)}><b>{cap(id === 'receita' ? 'uma receita de casa' : TRADICOES69[id].nome)}</b><small>{TRADICOES69[id].sobre}</small></BotaoAcao>)}</div>
          : <button type="button" className="botao botao--discreto" onClick={() => setComecar(true)}>Começar outra tradição</button>)}
        {findas.length > 0 && <details className="detalhes"><summary>As que acabaram ({findas.length})</summary><ul>{findas.map(t => <li key={t.id}><strong>{cap(nomeDaTradicao69(t))}</strong>, até {anoDe(t.fim!)}. {t.motivo}</li>)}</ul></details>}
      </div>
    </Secao>
  );
}
