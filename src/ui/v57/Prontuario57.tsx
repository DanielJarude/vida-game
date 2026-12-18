/**
 * VIDA 57 · fase 11: o prontuário na tela. A FICHA (os registros com data, o mais recente em cima), O QUE ESTÁ EM CURSO
 * (a etapa do tratamento, a fila em meses, a carência do plano), O CORPO desenhado com a marca onde ficou sequela
 * (enquanto ela durar: para sempre), o plano com o preço de hoje e o da próxima faixa de idade, e o caso por decidir.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import { NOME_REGISTRO57, avisoDoPlano57, casoDaSaude57, prontuario57, type Sequela57 } from '../../motor/v57/saude/prontuario57';
import './prontuario57.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'saude57', ...op } } as unknown as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Onde a marca fica no desenho do corpo. */
const LUGAR: Record<Sequela57['id'], { x: number; y: number }> = { voz: { x: 30, y: 27 }, coluna: { x: 30, y: 52 }, articulacao: { x: 24, y: 86 } };

/** O que o desenho mostra, em dados (o teste confere isto). */
export function cenaDoProntuario57(vida: Vida): { marcas: Sequela57['id'][]; registros: number; emCurso: string[]; caso?: string } {
  const p = prontuario57(vida);
  return { marcas: p.sequelas.map(s => s.id), registros: p.registros.length, emCurso: p.emUso.map(u => `${u.id}:${u.estado}`), ...(casoDaSaude57(vida) ? { caso: casoDaSaude57(vida)!.id } : {}) };
}

export function Prontuario57({ vida, agir }: { vida: Vida; agir: Agir }) {
  const [tudo, setTudo] = useState(false);
  const p = prontuario57(vida);
  const caso = casoDaSaude57(vida);
  const cena = cenaDoProntuario57(vida);
  const vazio = !p.registros.length && !p.emUso.length && !p.sequelas.length && !p.plano && !caso && !p.rede.semDireito;
  if (vazio) return null;
  const lista = tudo ? p.registros : p.registros.slice(0, 6);
  return (
    <section className="pront57" aria-label="O histórico de saúde" data-pront57={cena.marcas.join(' ') || 'limpo'}>
      <h4>O histórico de saúde</h4>
      <div className="pront57__topo">
        <svg className="pront57__corpo" viewBox="0 0 60 110" role="img" aria-label={p.sequelas.length ? `O corpo, com marca em: ${p.sequelas.map(s => s.parte).join(', ')}` : 'O corpo, sem sequela'}>
          <circle className="pront57__linha" cx="30" cy="12" r="8" />
          <path className="pront57__linha" d="M30 20v6M18 30h24l3 28h-6l-1-18v24l-2 40h-6l-1-38h-2l-1 38h-6l-2-40V40l-1 18h-6z" />
          {p.sequelas.map(s => <circle key={s.id} className="pront57__marca" data-marca57={s.id} cx={LUGAR[s.id].x} cy={LUGAR[s.id].y} r="5" />)}
        </svg>
        <div>
          {p.sequelas.length === 0 && <p className="nota">Nenhuma sequela no corpo.</p>}
          {p.sequelas.map(s => <p key={s.id} className="pront57__sequela"><strong>{s.nome}</strong> ({s.parte}, desde {anoDe(s.t)}). Fecha {s.fecha.join(' e ')}.</p>)}
          {p.rede.semDireito && <p className="pront57__aviso">Sem carteira assinada, o instituto da previdência não atende você: resta a santa casa, por caridade, com o dobro da espera.</p>}
        </div>
      </div>

      {caso && (
        <div className="pront57__caso" data-caso57={caso.id}>
          <h5>{caso.titulo}</h5>
          <p>{caso.texto}</p>
          <div className="pront57__botoes">
            {caso.saidas.map(s => <BotaoAcao key={s.id} vida={vida} agir={agir} acao={P({ acao: 'caso', saida: s.id })}>{s.texto}<small className="mesa42__efeito">{s.efeito}</small></BotaoAcao>)}
          </div>
        </div>
      )}

      {p.emUso.length > 0 && (
        <div className="pront57__bloco">
          <h5>Em curso</h5>
          <ul>
            {p.emUso.map(u => (
              <li key={u.id} data-estado57={u.estado}>
                <strong>{cap(u.nome)}</strong>{u.desde ? <span> · diagnóstico em {u.desde}</span> : null}
                <span className="pront57__oque">{u.estado === 'tratando' ? u.oQue : ''}</span>
                <p>{u.nota}</p>
                {u.etapa && <span className="pront57__etapas" aria-hidden="true">{Array.from({ length: u.etapa.de }, (_, k) => <i key={k} data-feita57={k < u.etapa!.n ? '1' : '0'} />)}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="pront57__bloco">
        <h5>O plano de saúde</h5>
        {p.plano ? (
          <>
            <p>{dinheiro(p.plano.hoje)} por mês{p.plano.desde ? `, desde ${p.plano.desde}` : ''}.{p.plano.proxima ? ` Aos ${p.plano.proxima.aos} anos sobe para ${dinheiro(p.plano.proxima.valor)}.` : ' Esta é a última faixa de idade: daqui em diante, só o reajuste do ano.'}</p>
            {p.plano.carencia.length > 0 && <p className="pront57__aviso">Em carência: {p.plano.carencia.map(c => c.nome).join(', ')}.</p>}
            {p.plano.negativas > 0 && <p className="nota">O plano já negou cobertura {p.plano.negativas === 1 ? 'uma vez' : `${p.plano.negativas} vezes`}.</p>}
          </>
        ) : <p className="nota">Sem plano: o atendimento é por {p.rede.nome}, com fila, ou do bolso. Se contratar: {avisoDoPlano57(vida).charAt(0).toLowerCase() + avisoDoPlano57(vida).slice(1)}</p>}
      </div>

      {p.registros.length > 0 && (
        <div className="pront57__bloco">
          <h5>A ficha ({p.registros.length} {p.registros.length === 1 ? 'registro' : 'registros'})</h5>
          <ol className="pront57__ficha">
            {lista.map((r, k) => <li key={`${r.t}-${k}`} data-tipo57={r.tipo}><span className="pront57__data">{r.ano} · {r.idade} anos</span><span className="pront57__tipo">{NOME_REGISTRO57[r.tipo]}</span><span>{r.texto}</span></li>)}
          </ol>
          {p.registros.length > 6 && <button type="button" className="pront57__mais" onClick={() => setTudo(!tudo)}>{tudo ? 'Ver só os últimos' : `Ver os ${p.registros.length} registros`}</button>}
        </div>
      )}
    </section>
  );
}
