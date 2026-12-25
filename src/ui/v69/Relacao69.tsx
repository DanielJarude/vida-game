/** VIDA 69 · em Pessoas: o trisal (três vínculos iguais) ou a relação aberta (o casal e o que ele combinou). */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { idade, idadePessoa, parceiro } from '../../motor/nucleo';
import { trioDe } from '../../motor/sistemas/afetosAdultos';
import { combinadosDe69 } from '../../motor/sistemas/combinados69';
import { casaDoTrisal69, forcaEmPalavras69, saindoDentro69, vinculosDoTrisal69, type OpRelacao69 } from '../../motor/v69/relacoes69';
import { disponibilidade } from '../../motor/acoes';
import { Retrato } from '../avatar/Retrato';
import { RetratoDoJogador17 } from '../avatar/RetratoDoJogador17';
import { BotaoAcao, Secao } from '../comum';
import './v69.css';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrir: (id: string) => void };
const op = (x: Omit<OpRelacao69, 'o'> & Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'relacao69', ...x } } as unknown as Acao);
const Eu = ({ vida, t }: { vida: Vida; t: number }) => <RetratoDoJogador17 vida={vida} visual={vida.eu.visual} genero={vida.eu.genero} idade={idade(vida)} semente={vida.eu.semente ?? 'eu'} tamanho={t} rotulo={vida.eu.nome} />;
const Rosto = ({ vida, p, t }: { vida: Vida; p: Pessoa; t: number }) => <Retrato visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} especie={p.especie} tamanho={t} rotulo={p.nome} />;

/** Escolhas de uma lista só: a atual marcada, as outras com o motivo quando não dá. */
function Escolha({ vida, agir, titulo, atual, itens }: { vida: Vida; agir: P['agir']; titulo: string; atual: string; itens: { id: string; rotulo: string; acao: Acao }[] }) {
  const motivos = [...new Set(itens.filter(x => x.id !== atual).map(x => disponibilidade(vida, x.acao)).filter(d => d.grau !== 'permitido' && d.motivo).map(d => d.motivo!))];
  return (
    <div className="rel69__escolha" role="group" aria-label={titulo}>
      <h3>{titulo}</h3>
      <div>{itens.map(x => <button key={x.id} type="button" className="chip" aria-pressed={x.id === atual} disabled={x.id !== atual && disponibilidade(vida, x.acao).grau !== 'permitido'} onClick={() => { if (x.id !== atual) agir(x.acao); }}>{x.rotulo}</button>)}</div>
      {motivos.map(m => <p key={m} className="nota">{m}</p>)}
    </div>
  );
}

export function Relacao69({ vida, agir, abrir }: P) {
  if (trioDe(vida)) return <Trisal vida={vida} agir={agir} abrir={abrir} />;
  const par = parceiro(vida);
  return par?.vin.romance?.acordo ? <Aberta vida={vida} agir={agir} abrir={abrir} par={par.p} /> : null;
}

function Trisal({ vida, agir, abrir }: P) {
  const [sel, setSel] = useState<'eu-a' | 'eu-b' | 'a-b'>('eu-a');
  const t = trioDe(vida)!, A = vida.pessoas[t.a], B = vida.pessoas[t.b];
  const pares = vinculosDoTrisal69(vida), par = pares.find(x => x.id === sel)!;
  const PONTO = { eu: [160, 46], a: [56, 196], b: [264, 196] } as const;
  const lado = (id: string) => id.split('-') as [keyof typeof PONTO, keyof typeof PONTO];
  const anos = Math.floor((vida.t - t.desde) / 12);
  return (
    <Secao titulo={`${vida.eu.nome}, ${A.nome} e ${B.nome}`}>
      <div className="rel69">
        <div className="rel69__cabeca">
          <div className="rel69__tri">
            <svg viewBox="0 0 320 250" aria-hidden="true">{pares.map(x => { const [i, j] = lado(x.id); return <line key={x.id} x1={PONTO[i][0]} y1={PONTO[i][1]} x2={PONTO[j][0]} y2={PONTO[j][1]} className={sel === x.id ? 'rel69__linha rel69__linha--sel' : 'rel69__linha'} strokeWidth={2 + x.forca / 14} />; })}</svg>
            <span style={{ left: '50%', top: '18.4%' }}><Eu vida={vida} t={72} /><b>Você</b></span>
            {([[A, PONTO.a], [B, PONTO.b]] as const).map(([p, [x, y]]) => <button key={p.id} type="button" style={{ left: `${x / 3.2}%`, top: `${y / 2.5}%` }} onClick={() => abrir(p.id)} aria-label={`Abrir a ficha de ${p.nome}`}><Rosto vida={vida} p={p} t={72} /><b>{p.nome}</b></button>)}
          </div>
          <div>
            <p>Trisal {anos < 1 ? 'há menos de um ano' : `há ${anos} ${anos === 1 ? 'ano' : 'anos'}`}. Os três namoram entre si.{t.ciumes >= 30 ? ' Os ciúmes andam aparecendo.' : ''}</p>
            <ul className="rel69__pares">{pares.map(x => <li key={x.id}><button type="button" aria-pressed={sel === x.id} onClick={() => setSel(x.id)}><span>{x.nomes.join(' e ')}</span><b>{forcaEmPalavras69(x.forca)}</b></button></li>)}</ul>
          </div>
        </div>
        <h3>{par.nomes.join(' e ')}</h3>
        <div className="opcoes68">
          {sel === 'a-b' ? <>
            <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'tempo_deles' })}><b>Dar um tempo só deles</b><small>O vínculo entre os dois cresce.</small></BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'aproximar' })}><b>Ajudar os dois a se entender</b><small>Pode ajudar bastante ou parecer que você tomou partido.</small></BotaoAcao>
          </> : <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'tempo_com', pessoa: sel === 'eu-a' ? t.a : t.b })}><b>Um dia só de vocês dois</b><small>Aproxima. Se um lado ficar para trás, vêm os ciúmes.</small></BotaoAcao>}
        </div>
        <h3>Os três juntos</h3>
        <div className="opcoes68">
          <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'sair' })}><b>Sair os três</b><small>Os três vínculos crescem um pouco.</small></BotaoAcao>
          <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'conversar' })}><b>Rever o combinado</b><small>Diminui os ciúmes.</small></BotaoAcao>
          <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'cerimonia' })}><b>Fazer uma cerimônia dos três</b><small>Um marco para os três. A lei não registra.</small></BotaoAcao>
        </div>
        <div className="rel69__combinados">
          <Escolha vida={vida} agir={agir} titulo="Casa" atual={casaDoTrisal69(vida)} itens={([['tres', 'Os três juntos'], ['revezar', 'Revezar entre as casas'], ['cada', 'Cada um na sua']] as const).map(([id, rotulo]) => ({ id, rotulo, acao: op({ acao: 'casa', casa: id }) }))} />
          <Escolha vida={vida} agir={agir} titulo="Dinheiro da casa" atual={t.financas} itens={([['conjuntas', 'Conforme a renda'], ['igual', 'Três partes iguais'], ['separadas', 'Separado']] as const).map(([id, rotulo]) => ({ id, rotulo, acao: op({ acao: 'dinheiro', dinheiro: id }) }))} />
        </div>
        <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'desfazer' })} variante="perigo">Desfazer o trisal</BotaoAcao>
      </div>
    </Secao>
  );
}

const REGRAS = [
  { id: 'contar', nome: 'Contar um para o outro', sobre: 'A confiança cresce todo ano. Sem isso, ela cai.' }, { id: 'prioridade', nome: 'O casal vem primeiro', sobre: 'Passar mais tempo com outra pessoa quebra o combinado.' },
  { id: 'conhecidos', nome: 'Vale amigo em comum', sobre: 'Se não vale, sair com um amigo conta como traição.' }, { id: 'casa', nome: 'Pode trazer para casa', sobre: 'Pode incomodar quem sente ciúmes.' }
] as const;

function Aberta({ vida, agir, abrir, par }: P & { par: Pessoa }) {
  const c = combinadosDe69(vida), fora = saindoDentro69(vida), poli = vida.vinculos[par.id].romance?.acordo === 'poliamor';
  const motivos = [...new Set(REGRAS.map(r => disponibilidade(vida, op({ acao: 'regra', regra: r.id, vale: !c[r.id] }))).filter(d => d.grau !== 'permitido').map(d => d.motivo!))];
  return (
    <Secao titulo={`Você e ${par.nome}: relação aberta`}>
      <div className="rel69">
        <p>Vocês são um casal, e {poli ? 'cada um pode ter outro amor' : 'cada um pode sair com outras pessoas'}. O que vale é o que combinaram: quebrar isso é que conta como traição.</p>
        <h3>O que vocês combinaram</h3>
        <ul className="rel69__regras">{REGRAS.map(r => { const a = op({ acao: 'regra', regra: r.id, vale: !c[r.id] }); return <li key={r.id}><label><input type="checkbox" role="switch" checked={c[r.id]} disabled={disponibilidade(vida, a).grau !== 'permitido'} onChange={() => agir(a)} /><span><b>{r.nome}</b><small>{r.sobre}</small></span></label></li>; })}</ul>
        {motivos.map(m => <p key={m} className="nota">{m}</p>)}
        <h3>Saindo com</h3>
        {fora.length ? <ul className="rel69__fora">{fora.map(p => <li key={p.id}><button type="button" onClick={() => abrir(p.id)}><Rosto vida={vida} p={p} t={52} /><span><b>{p.nome}</b><small>{c.contar ? `${par.nome} sabe.` : `Vocês combinaram não contar.`}</small></span></button><BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'apresentar', pessoa: p.id })}>Apresentar a {par.nome}</BotaoAcao></li>)}</ul> : <p className="nota">Ninguém agora.</p>}
        {fora.length > 0 && <p className="nota">{poli ? 'Para virar trisal, a outra relação precisa ser um namoro, e os três precisam querer. A proposta fica na ficha da pessoa.' : `Para namorar também outra pessoa, converse com ${par.nome} sobre poliamor, na ficha.`}</p>}
      </div>
    </Secao>
  );
}
