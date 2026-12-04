/** VIDA 40 · item 5 — a linha do tempo da empresa (desde a abertura ou a compra) e o sucessor escolhido em vida. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Empresa, Vida } from '../../motor/tipos';
import { anoDe, mesDe } from '../../motor/tempo';
import { BotaoAcao } from '../comum';
import { candidatosASucessor40, linhaDoTempoDaEmpresa40 } from '../../motor/sistemas/empresas40';

const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const P = (op: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op });

export function HistoriaDaEmpresa40({ vida, agir, e }: { vida: Vida; agir: (a: Acao) => boolean; e: Empresa }) {
  const linhas = linhaDoTempoDaEmpresa40(e);
  const [todas, setTodas] = useState(false);
  const candidatos = e.estado !== 'encerrada' && e.papel !== 'investidor' ? candidatosASucessor40(vida) : [];
  const [escolha, setEscolha] = useState('');
  const sucessor = e.sucessor40 ? vida.pessoas[e.sucessor40]?.nome : undefined;
  const alvo = escolha || candidatos[0]?.id || '';
  const mostradas = todas ? linhas : linhas.slice(0, 8);
  return (
    <section className="e13-bloco historia40" aria-labelledby={`historia40-${e.id}`}>
      <h4 className="e13-titulo" id={`historia40-${e.id}`}>A história da empresa</h4>
      {linhas.length === 0 ? <p className="nota">Nada registrado ainda.</p> : (
        <ol className="historia40__lista">
          {mostradas.map((h, k) => <li key={k}><span className="historia40__data">{MES[mesDe(h.t)]} {anoDe(h.t)}</span> {h.texto}</li>)}
        </ol>
      )}
      {linhas.length > 8 && <button type="button" className="botao botao--discreto" onClick={() => setTodas(x => !x)}>{todas ? 'Mostrar menos' : `Ver tudo (${linhas.length})`}</button>}
      {candidatos.length > 0 && (
        <div className="historia40__sucessao">
          <p className="nota">{sucessor ? `Na herança, a empresa fica com ${sucessor}.` : 'Sem sucessor escolhido: na herança, a sua parte é vendida.'}</p>
          <div className="grupo-acoes grupo-acoes--linha">
            <label className="campo"><span className="campo__rotulo">Sucessor</span>
              <select value={alvo} onChange={x => setEscolha(x.target.value)}>
                {candidatos.map(c => <option key={c.id} value={c.id}>{c.nome} ({c.laco})</option>)}
              </select>
            </label>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'empresa_sucessor40', empresaId: e.id, pessoaId: alvo })} variante="secundario">Escolher como sucessor</BotaoAcao>
            {sucessor && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'empresa_sucessor40', empresaId: e.id, pessoaId: '' })} variante="discreto">Deixar em aberto</BotaoAcao>}
          </div>
        </div>
      )}
    </section>
  );
}
