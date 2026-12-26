/**
 * VIDA 70 · AS VIDAS DESAFIO: a tela de escolher uma vida já no meio do caminho e as peças que cada uma libera.
 * Aberta da tela inicial; os rostos são sorteados da semente de cada desafio (os mesmos para todo mundo).
 */
import { useEffect, useState } from 'react';
import type { ControleVida } from '../useVida';
import { DESAFIOS70, desafioDaPeca70, LOJA_DA_PECA70, peca70, PECAS70, type Desafio70 } from '../../motor/dados/desafios70';
import { Retrato } from '../avatar/Retrato';
import { DesenhoExclusivo70 } from '../ilustracao/exclusivos70';
import { Partes67 } from '../v67/Partes67';
import { ROSTOS70 } from './rostosDesafio70';
import './desafios70.css';

const NOVAS = DESAFIOS70.filter(x => x.nova), VELHAS = DESAFIOS70.filter(x => !x.nova);
const reais = (n: number) => `R$ ${n.toLocaleString('pt-BR')}`;
const Rosto = ({ d, t }: { d: Desafio70; t: number }) => <Retrato especie={undefined} genero={d.genero} idade={d.idade} visual={ROSTOS70[d.id].visual} semente={ROSTOS70[d.id].semente ?? 'eu'} tamanho={t} rotulo={`${d.nome}, ${d.idade} anos`} />;

export function Desafios70({ c }: { c: ControleVida }) {
  const [aberto, setAberto] = useState<string | null>(null);
  const [anda, setAnda] = useState<{ anos: number; de: number } | null>(null);
  const [erro, setErro] = useState(false);
  /** O espaço escolhido e a confirmação de apagar a vida que está nele. */
  const [vaga, setVaga] = useState<number | null>(null);
  const [certeza, setCerteza] = useState(false);
  const [espera, setEspera] = useState<{ x: Desafio70; n: number } | null>(null);
  const livres = c.estatisticas?.desbloqueios ?? [];
  const d = DESAFIOS70.find(x => x.id === aberto);
  const comecar = async (x: Desafio70) => {
    setErro(false); setAnda({ anos: 0, de: x.idade });
    if (!(await c.comecarDesafio70(x.id, setAnda))) { setErro(true); setAnda(null); }
  };
  const noEspaco = (n: number) => { const r = n === c.espaco ? c.salva ?? undefined : c.espacos[n - 1] ?? undefined; return r && { nome: r.nome, idade: r.idade, morta: !!r.morta }; };
  const lugar = vaga ?? ([c.espaco, 1, 2, 3].find(n => !noEspaco(n)) ?? c.espaco), dono = noEspaco(lugar);
  const vai = (x: Desafio70) => { setCerteza(false); if (lugar === c.espaco) void comecar(x); else { setAnda({ anos: 0, de: x.idade }); setEspera({ x, n: lugar }); c.escolherEspaco(lugar); } };
  // A troca de espaço termina antes de a vida nova ser gravada (o armazém pode ser assíncrono).
  useEffect(() => { if (espera && c.espaco === espera.n && c.pronto) { setEspera(null); void comecar(espera.x); } });
  const abrir = (id: string | null) => { setAberto(id); setCerteza(false); setErro(false); };
  return (
    <main className="desafios70">
      <button type="button" className="botao botao--discreto" disabled={!!anda} onClick={() => { if (d) abrir(null); else c.setTela('inicio'); }}>← {d ? 'Vidas Desafio' : 'Início'}</button>
      <h1>{d ? d.titulo : 'Vidas Desafio'}</h1>
      {d ? (
        <div className="desafios70__um">
          <div className="desafios70__premio">
            <DesenhoExclusivo70 id={d.peca} largura={280} />
            <b>{peca70(d.peca)!.nome}</b><small>{peca70(d.peca)!.oque}</small>
            <small>{livres.includes(d.peca) ? 'Você já liberou esta peça' : 'Liberada quando você cumprir'}</small>
          </div>
          <div>
            <div className="desafios70__cena"><Rosto d={d} t={92} /><p><b>{d.nome}, {d.idade} anos, {d.onde}</b><br />{d.situacao}</p></div>
            <h2>O que cumprir</h2>
            <p className="desafios70__alvo">{d.objetivo}</p>
            <h2>Como você começa</h2>
            <ul>{d.comeca.map(x => <li key={x}>{x}</li>)}</ul>
            <p className="nota">{d.dica}</p>
            {anda ? <p role="status" className="desafios70__anda"><progress max={anda.de} value={anda.anos} aria-label="Montando a vida" /> {anda.anos < 1 ? 'Nascendo…' : `Vivendo os ${anda.anos} anos até aqui…`}</p>
              : <>
                <h2>Em qual espaço?</h2>
                <div className="vagas71" role="group" aria-label="Em qual espaço?">{[1, 2, 3].map(n => { const r = noEspaco(n); return (
                  <button key={n} type="button" aria-pressed={n === lugar} data-vaga71={n} onClick={() => { setVaga(n); setCerteza(false); }}><b>Vida {n}</b><span>{r ? `${r.nome}${r.morta ? ' (legado)' : `, ${r.idade} ${r.idade === 1 ? 'ano' : 'anos'}`}` : 'Vazio'}</span></button>); })}</div>
                {certeza && dono ? (
                  <div className="ocupado71" role="alert">
                    <p><b>Começar na Vida {lugar} apaga a vida que está lá.</b></p><p>{dono.nome}{dono.morta ? '' : `, ${dono.idade} anos`}, não volta mais.</p>
                    <button type="button" className="botao botao--secundario" onClick={() => setCerteza(false)}>Escolher outro espaço</button>
                    <button type="button" className="botao botao--secundario" onClick={() => c.setTela('copia')}>Guardar uma cópia antes</button>
                    <button type="button" className="botao botao--perigo" onClick={() => vai(d)}>Apagar e começar</button>
                  </div>
                ) : <button type="button" className="botao botao--principal" disabled={!c.pronto} onClick={() => (dono ? setCerteza(true) : vai(d))}>{livres.includes(d.peca) ? 'Viver de novo' : 'Viver esta vida'}</button>}
              </>}
            {erro && <p role="alert">Não deu para montar esta vida agora. Tente de novo.</p>}
          </div>
        </div>
      ) : (
        <Partes67 chave="desafios70" rotulo="Partes de Vidas Desafio" padrao="novas" partes={[
          ...([['novas', `${NOVAS.length} novas`, NOVAS], ['primeiras', 'As primeiras', VELHAS]] as const).map(([id, rotulo, lista]) => ({ id, rotulo, ver: () => <>
            <p className="nota">Uma vida já no meio do caminho e uma coisa a cumprir. Quem cumpre libera uma peça que não existe em outro lugar.</p>
            <ul className="desafios70__lista">{lista.map(x => (
              <li key={x.id}><button type="button" onClick={() => abrir(x.id)}>
                <Rosto d={x} t={76} />
                <span className="desafios70__texto"><b>{x.titulo}</b><span>{x.idade} anos. {x.situacao}</span><small>{x.objetivo} · {x.nivel}</small></span>
                <span className={`desafios70__mini${livres.includes(x.peca) ? '' : ' desafios70__mini--trava'}`}><DesenhoExclusivo70 id={x.peca} largura={104} rotulo={livres.includes(x.peca) ? `${peca70(x.peca)!.nome}, liberada` : 'Peça trancada'} /></span>
              </button></li>))}</ul>
          </> })),
          { id: 'pecas' as const, rotulo: 'Suas peças', conta: livres.length, ver: () => <>
            {livres.length ? <p className="nota">Você tem {livres.length} de {PECAS70.length}. Em cada vida, a peça ainda precisa ser comprada na loja dela.</p>
              : <div className="vazio71"><p>Nenhuma peça liberada ainda. São {PECAS70.length}, e cada uma sai de uma vida.</p><button type="button" className="botao botao--secundario" onClick={() => abrir(NOVAS[0].id)}>Começar pela mais fácil: {NOVAS[0].titulo}</button></div>}
            <ul className="desafios70__pecas">{PECAS70.map(p => { const tem = livres.includes(p.id); return (
              <li key={p.id} className={tem ? '' : 'desafios70__trava'}><DesenhoExclusivo70 id={p.id} largura={170} rotulo={tem ? p.nome : 'Peça trancada'} /><b>{tem ? p.nome : 'Peça trancada'}</b><small>{tem ? `${p.oque}. ${reais(p.preco)}, ${LOJA_DA_PECA70[p.tipo]}` : `Cumpra "${desafioDaPeca70(p.id)!.titulo}"`}</small></li>); })}</ul>
          </> }
        ]} />
      )}
    </main>
  );
}
