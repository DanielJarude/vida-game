/**
 * VIDA 40 · item 6 — a diretoria (clube de futebol e organização de e-sports): quem está em cada cargo, como está indo,
 * os candidatos do ano, o pedido do dono ao diretor que contrata e o relatório do último ano.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { dinheiro as fmt } from '../../motor/texto';
import { leituraDoDiretor40, multaDoDiretor40, NOME_ESTILO40, type Cargo40, type Diretor40, type Diretoria40, type OpDiretoria40, type Perfil40 } from '../../motor/v40/diretoria40';

type Props = {
  vida: Vida; agir: (a: Acao) => boolean;
  cargos: readonly { id: Cargo40; nome: string; faz: string }[];
  diretoria?: Diretoria40;
  candidatos: (c: Cargo40) => Diretor40[];
  acao: (sub: OpDiretoria40) => Acao;
  /** O cargo que cumpre o pedido do dono (futebol / desempenho) e o que se pode pedir (setores ou funções). */
  cargoDoPedido: Cargo40;
  alvos: { id: string; nome: string }[];
  verbas: number[];
  caixa: number;
};

const PERFIS: { id: Perfil40; nome: string }[] = [{ id: 'titular', nome: 'Um titular' }, { id: 'promessa', nome: 'Uma promessa' }, { id: 'reserva', nome: 'Um reserva de confiança' }];

export function Diretoria40({ vida, agir, cargos, diretoria, candidatos, acao, cargoDoPedido, alvos, verbas, caixa }: Props) {
  const [aberto, setAberto] = useState<Cargo40 | null>(null);
  const [alvo, setAlvo] = useState(diretoria?.mandato?.alvo ?? 'qualquer');
  const [perfil, setPerfil] = useState<Perfil40>(diretoria?.mandato?.perfil ?? 'titular');
  const [verba, setVerba] = useState(diretoria?.mandato?.verba ?? verbas[1] ?? verbas[0] ?? 0);
  const d = diretoria?.diretores ?? {};
  const pedido = diretoria?.mandato;
  return (
    <section className="diretoria40" aria-labelledby="diretoria40-titulo">
      <h3 id="diretoria40-titulo" className="secao-fio">Diretoria</h3>
      <p className="nota">Você decide o rumo; os diretores executam. A competência de cada um só aparece depois de um ano de trabalho. Caixa: {fmt(caixa)}.</p>
      <ul className="diretoria40__cargos">
        {cargos.map(c => {
          const x = d[c.id];
          return (
            <li key={c.id} className="diretoria40__cargo">
              <div className="diretoria40__cabeca">
                <strong>{c.nome}</strong>
                <span className="diretoria40__faz">{c.faz}</span>
              </div>
              {x ? <p className="diretoria40__quem">{x.nome} · {leituraDoDiretor40(vida, x)} · {fmt(x.salario)}/ano · estilo {NOME_ESTILO40[x.estilo]}</p> : <p className="diretoria40__quem diretoria40__quem--vago">Cargo vago.</p>}
              <div className="grupo-acoes grupo-acoes--linha">
                <button type="button" className="botao botao--secundario" aria-expanded={aberto === c.id} onClick={() => setAberto(aberto === c.id ? null : c.id)}>{x ? 'Trocar' : 'Contratar'}</button>
                {x && <BotaoAcao vida={vida} agir={agir} acao={acao({ acao: 'demitir', cargo: c.id })} variante="discreto">Demitir (multa de {fmt(multaDoDiretor40(x))})</BotaoAcao>}
              </div>
              {aberto === c.id && (
                <ul className="diretoria40__candidatos">
                  {candidatos(c.id).map((k, i) => (
                    <li key={k.nome}>
                      <span>{k.nome} · {fmt(k.salario)}/ano · estilo {NOME_ESTILO40[k.estilo]} · {k.competencia >= 70 ? 'currículo forte' : k.competencia >= 50 ? 'currículo mediano' : 'currículo curto'}</span>
                      <BotaoAcao vida={vida} agir={x => { const ok = agir(x); if (ok) setAberto(null); return ok; }} acao={acao({ acao: 'contratar', cargo: c.id, i })} variante="secundario">Contratar</BotaoAcao>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <div className="diretoria40__pedido">
        <h4>O pedido ao {cargos.find(c => c.id === cargoDoPedido)?.nome.toLowerCase()}</h4>
        <p className="nota">{pedido ? `Em aberto: ${PERFIS.find(p => p.id === pedido.perfil)?.nome.toLowerCase()}${pedido.alvo === 'qualquer' ? '' : ` (${alvos.find(a => a.id === pedido.alvo)?.nome ?? pedido.alvo})`}, verba de ${fmt(pedido.verba)}. A diretoria vai ao mercado no fim da temporada.` : 'Sem pedido: ninguém é contratado sem você mandar (você continua podendo contratar pessoalmente no mercado).'}</p>
        <div className="grupo-acoes grupo-acoes--linha">
          <label className="campo"><span className="campo__rotulo">Para</span>
            <select value={alvo} onChange={e => setAlvo(e.target.value)}>
              <option value="qualquer">Onde precisar</option>
              {alvos.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}
            </select>
          </label>
          <label className="campo"><span className="campo__rotulo">Perfil</span>
            <select value={perfil} onChange={e => setPerfil(e.target.value as Perfil40)}>{PERFIS.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select>
          </label>
          <label className="campo"><span className="campo__rotulo">Verba</span>
            <select value={verba} onChange={e => setVerba(Number(e.target.value))}>{verbas.map(x => <option key={x} value={x}>{fmt(x)}</option>)}</select>
          </label>
          <BotaoAcao vida={vida} agir={agir} acao={acao({ acao: 'mandato', alvo, perfil, verba })} variante="secundario">Fazer o pedido</BotaoAcao>
          {pedido && <BotaoAcao vida={vida} agir={agir} acao={acao({ acao: 'sem_mandato' })} variante="discreto">Cancelar o pedido</BotaoAcao>}
        </div>
      </div>
      {diretoria?.relatorio && diretoria.relatorio.linhas.length > 0 && (
        <div className="diretoria40__relatorio">
          <h4>O relatório de {diretoria.relatorio.ano}</h4>
          <ul>{diretoria.relatorio.linhas.map((l, k) => <li key={k}>{l}</li>)}</ul>
        </div>
      )}
    </section>
  );
}
