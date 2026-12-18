/**
 * VIDA 57 · fase 9: "Quero jogar em...". A lista de clubes por país e divisão; em cada um, o interesse provável e o
 * motivo ANTES do pedido (o que falta, em número); o custo de pedir dito antes; a última resposta de cada clube; e a
 * proposta na mesa, quando o clube diz sim.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import { paisDaCidade } from '../../motor/dados/lugares';
import { divisaoDoNivel } from '../../motor/dados/clubes';
import { nomeDoPais } from '../../motor/mundo/registro';
import { propostaNaMesa } from '../../motor/sistemas/esporte';
import { CUSTO_DO_PEDIDO57, alvo57De, chaveDoAlvo57, clubesAlvo57, faltaEmPalavras57, ondeFica57, portaDoAlvo57, respostaDoClube57, type ClubeAlvo57, type Resposta57 } from '../../motor/v57/esporte/alvo57';
import './alvo57.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'alvo57', ...op } } as unknown as Acao);
const NIVEL_QUADRA = ['', 'Regional', 'Acesso', 'Segunda divisão', 'Elite'];
const emDez = (p: number) => { const n = Math.min(9, Math.round(p * 10)); return n <= 1 ? 'uma em dez' : `${n} em dez`; };
const ROTULO: Record<Resposta57['interesse'], string> = { alto: 'Interesse alto', 'médio': 'Interesse médio', baixo: 'Interesse baixo', nenhum: 'Sem interesse hoje' };

/** O que a lista mostra, em dados (o teste confere isto). */
export function listaDoAlvo57(vida: Vida): { grupos: { pais: string; nivel: number; clubes: (ClubeAlvo57 & { resposta: Resposta57 })[] }[]; total: number } {
  const e = vida.caminhos.esporte;
  if (!e || portaDoAlvo57(vida)) return { grupos: [], total: 0 };
  const todos = clubesAlvo57(vida, e).map(c => ({ ...c, resposta: respostaDoClube57(vida, e, c) }));
  const grupos: { pais: string; nivel: number; clubes: typeof todos }[] = [];
  for (const c of todos) { let g = grupos.find(x => x.pais === c.pais && x.nivel === c.nivel); if (!g) grupos.push(g = { pais: c.pais, nivel: c.nivel, clubes: [] }); g.clubes.push(c); }
  return { grupos, total: todos.length };
}

export function Alvo57({ vida, agir }: { vida: Vida; agir: Agir }) {
  const e = vida.caminhos.esporte;
  const [aberta, setAberta] = useState(false);
  const [pais, setPais] = useState<string | null>(null);
  const [clube, setClube] = useState<string | null>(null);
  if (!e || e.fase !== 'profissional') return null;
  const porta = portaDoAlvo57(vida);
  const mesa = propostaNaMesa(vida);
  const aqui = paisDaCidade(e.municipioId);
  if (porta) return (
    <section className="alvo57" data-alvo57="porta" aria-label="Quero jogar em">
      <h4>Quero jogar em...</h4>
      <p className="nota">{porta}</p>
    </section>
  );
  const l = aberta ? listaDoAlvo57(vida) : { grupos: [], total: 0 };
  const paises = [...new Set(l.grupos.map(g => g.pais))];
  const atual = pais && paises.includes(pais) ? pais : paises[0];
  const x = alvo57De(vida);
  return (
    <section className="alvo57" data-alvo57={aberta ? 'aberta' : 'fechada'} aria-label="Quero jogar em">
      <h4>Quero jogar em...</h4>
      {mesa && (
        <div className="alvo57__mesa" data-mesa57={mesa.clube}>
          <p><b>Há uma proposta na mesa:</b> {mesa.clube}, {dinheiro(mesa.salario)} por mês, contrato de {mesa.meses >= 24 ? `${Math.round(mesa.meses / 12)} anos` : 'um ano'}, {mesa.espaco === 'titular' ? 'como titular' : 'para brigar por posição'}. Vale até {anoDe(mesa.validaAte)}.</p>
          <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'ver' })}>Responder à proposta</BotaoAcao>
        </div>
      )}
      {!aberta && <button type="button" className="botao botao--discreto" onClick={() => setAberta(true)}>Escolher um clube e pedir para ir</button>}
      {aberta && (
        <>
          <p className="nota">{CUSTO_DO_PEDIDO57}</p>
          {paises.length > 1 && (
            <div className="alvo57__paises" role="tablist" aria-label="Países">
              {paises.map(p => <button key={p} type="button" role="tab" aria-selected={p === atual} className="alvo57__pais" onClick={() => { setPais(p); setClube(null); }}>{nomeDoPais(p)}</button>)}
            </div>
          )}
          {l.grupos.filter(g => g.pais === atual).map(g => (
            <div key={`${g.pais}${g.nivel}`} className="alvo57__divisao" data-divisao57={g.nivel}>
              <h5>{e.modalidade === 'futebol' ? divisaoDoNivel(g.nivel, g.pais) : NIVEL_QUADRA[g.nivel]}</h5>
              <ul>
                {g.clubes.map(c => {
                  const id = chaveDoAlvo57(c), r = c.resposta, ult = x?.respostas[id];
                  return (
                    <li key={id} data-clube57={id} data-interesse57={r.interesse} data-grau57={r.grau}>
                      <button type="button" className="alvo57__clube" aria-expanded={clube === id} onClick={() => setClube(clube === id ? null : id)}>
                        <b>{c.clube}</b><span>{ondeFica57(c, aqui)}</span><span className={`alvo57__interesse alvo57__interesse--${r.grau}`}>{ROTULO[r.interesse]}</span>
                      </button>
                      {clube === id && (
                        <div className="alvo57__detalhe">
                          {r.grau === 'sim' && <p>Se pedir hoje: a chance de proposta é de {emDez(r.chance)}. A oferta seria de {dinheiro(r.oferta.salario)} por mês, contrato de {r.oferta.meses >= 24 ? `${Math.round(r.oferta.meses / 12)} anos` : 'um ano'}, {r.oferta.espaco === 'titular' ? 'como titular' : `para brigar por posição (${dinheiro(r.oferta.salarioTitular)} se ganhar a vaga)`}{r.oferta.taxa ? `; pagariam ${dinheiro(r.oferta.taxa)} ao seu clube` : ''}.</p>}
                          {r.grau !== 'sim' && <p>{r.grau === 'nao' ? 'Hoje a resposta seria não:' : 'Hoje a resposta seria "agora não". O que falta:'}</p>}
                          {r.motivos.length > 0 && <ul className="alvo57__faltas">{r.motivos.map((m, k) => <li key={k}>{faltaEmPalavras57(m)}</li>)}</ul>}
                          {ult && <p className="nota">Em {anoDe(ult.t)}: {ult.texto}</p>}
                          <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'pedir', clube: id })}>Pedir para jogar {c.clube.startsWith('equipe') ? `na ${c.clube}` : `em ${c.clube}`}</BotaoAcao>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </>
      )}
    </section>
  );
}
