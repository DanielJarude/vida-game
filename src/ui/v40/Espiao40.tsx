/** VIDA 40 · item 10 — o espião: a agência, a cobertura, as missões do ano, as fontes, a proposta de virar agente duplo. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { BotaoAcao } from '../comum';
import { MISSOES40, agencia40, ehEspiao40, guerraFria40, type Missao40 } from '../../motor/v40/espiao40';

const P = (op: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op });
const palavraDaExposicao = (n: number) => (n >= 60 ? 'quase queimada' : n >= 35 ? 'gente demais viu o seu rosto' : n >= 15 ? 'alguma' : 'limpa');

export function Espiao40({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [cobertura, setCobertura] = useState(true);
  if (!ehEspiao40(vida)) return null;
  const e = vida.espiao40;
  const proposta = e?.proposta !== undefined && anoDe(e.proposta) === anoDe(vida.t);
  return (
    <section className="espiao40" aria-labelledby="espiao40-titulo">
      <h3 id="espiao40-titulo" className="secao-fio">O serviço de inteligência</h3>
      <p className="nota">Você trabalha para {agencia40(vida)}{guerraFria40(vida) ? ', em plena Guerra Fria' : ''}. Ninguém em casa pode saber o que você faz. Cobertura: {palavraDaExposicao(e?.exposicao ?? 0)}{e ? ` · ${e.sucessos} de ${e.missoes} missões cumpridas` : ''}{e?.fontes.length ? ` · fontes: ${e.fontes.map(id => vida.pessoas[id]?.nome).filter(Boolean).join(', ')}` : ''}.</p>
      {proposta && (
        <div className="campo40__situacao" role="status">
          <strong>A proposta de outro país</strong>
          <p className="nota">Dinheiro, muito, em troca do que você sabe. Aceitar é virar agente duplo; recusar e reportar conta a seu favor.</p>
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'espiao40', acao: 'proposta', aceitar: false })} variante="secundario">Recusar e reportar</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'espiao40', acao: 'proposta', aceitar: true })} variante="discreto">Aceitar o envelope</BotaoAcao>
          </div>
        </div>
      )}
      <label className="marcar"><input type="checkbox" checked={cobertura} onChange={x => setCobertura(x.target.checked)} /> Com cobertura diplomática (se a identidade cair no exterior, a saída é a expulsão, não a prisão)</label>
      <ul className="crime40__lista">
        {(Object.keys(MISSOES40) as Missao40[]).map(m => (
          <li key={m} className="crime40__cartao">
            <strong>{MISSOES40[m].nome}</strong>
            <p className="nota">{MISSOES40[m].sobre}</p>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'espiao40', acao: 'missao', missao: m, cobertura })} variante="secundario">Aceitar a missão</BotaoAcao>
          </li>
        ))}
      </ul>
    </section>
  );
}
