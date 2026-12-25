/**
 * VIDA 57 · fase 6: a estrada na tela. O PÁTIO (cada veículo de trabalho com a carroceria certa; a luz do painel acesa
 * com a revisão vencida; o veículo no acostamento, com o triângulo, enquanto estiver quebrado), AS ROTAS DO ANO (uma
 * linha por frete feito, cortada onde a viagem não chegou), a habilitação com o que falta em número, o frete com a
 * conta inteira antes da escolha e o caso da estrada à espera.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { naFrota66 } from '../../motor/v66/dinheiro/regras66';
import { dinheiro } from '../../motor/texto';
import { ocupacaoOuNula } from '../../motor/dados/ocupacoes';
import { modeloPesado57, type Carroceria57, type Cat57 } from '../../motor/dados57/pesados57';
import {
  casoAberto57, chanceDeQuebra57, custoDaRevisao57, custoDosPneus57, estrada57De, fretesDoAno57, idadeDoPesado57, nomeDaCarga57, nomeDaRota57,
  dividaDoPesado57, pesados57, pneuDoFrete57, revisaoVencida57, sobraDoFrete57, temCat57, valorDoPesado57, type Pesado57
} from '../../motor/v57/estrada/estrada57';
import { Onibus59 } from '../v59/Onibus59';
import { COMPRIMENTO66 } from '../ilustracao/pesados66';
import { DesenhoPesado66 } from '../v66/DesenhoPesado66';
import { acaoDaEstrada, emDez, Habilitacao66 } from '../v66/Pesados66';
import { Pesados69 } from '../v69/loja/Pesados69';
import './estrada57.css';

type Agir = (a: Acao) => boolean;
const P = acaoDaEstrada;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** O que o desenho do pátio mostra, em dados (o teste confere isto). */
export function cenaDoPatio57(vida: Vida): { id: string; carroceria: Carroceria57; luz: boolean; acostamento: boolean }[] {
  return pesados57(vida).map(p => ({ id: p.id, carroceria: p.modelo, luz: revisaoVencida57(vida, p), acostamento: !!p.quebrado }));
}

const ESCALA66 = 0.45;
const largura66 = (c: Carroceria57) => COMPRIMENTO66[c] * ESCALA66;
/** O veículo, de lado (VIDA 66: o mesmo desenho da loja e da garagem). */
function Veiculo({ c, x, id, anoFab, luz, acostamento }: { c: Carroceria57; x: number; id: string; anoFab: number; luz: boolean; acostamento: boolean }) {
  const L = largura66(c), y = acostamento ? 104 : 92;
  return (
    <g className={`estrada57__veiculo${acostamento ? ' estrada57__veiculo--parado' : ''}`} transform={`translate(${x} ${y})${acostamento ? ' rotate(-3)' : ''}`} data-carroceria57={c}>
      <g transform={`translate(${-(120 * ESCALA66 - L / 2)} ${-122 * ESCALA66})`}><DesenhoPesado66 modelo={c} semente={id} anoFab={anoFab} largura={240 * ESCALA66} /></g>
      {luz && <circle className="estrada57__luz" cx={L - 9} cy={-14} r="2.6" />}
      {acostamento && <path className="estrada57__triangulo" d={`M${L + 10} 0 l6 -11 l6 11 z`} />}
    </g>
  );
}

function Patio({ vida }: { vida: Vida }) {
  const cena = cenaDoPatio57(vida);
  const x = estrada57De(vida);
  const rotas = x?.rotas ?? [];
  let px = 8;
  // VIDA 66: até oito veículos: o pátio alarga em vez de cortar.
  const larg = Math.max(360, cena.reduce((t, c) => t + largura66(c.carroceria) + 30, 8));
  const legenda = [
    cena.length === 0 ? 'o pátio vazio' : cena.map(c => `${modeloPesado57(c.carroceria).nome}${c.acostamento ? ' (no acostamento, à espera do conserto)' : c.luz ? ' (a luz da revisão acesa)' : ''}`).join(', '),
    rotas.length ? `${rotas.length === 1 ? 'uma rota' : `${rotas.length} rotas`} neste ano${rotas.some(r => !r.ok) ? `, ${rotas.filter(r => !r.ok).length} sem chegar` : ''}` : 'nenhum frete neste ano'
  ].join(' · ');
  return (
    <figure className="estrada57__fig" data-patio57 data-veiculos57={cena.length} data-luz57={cena.filter(c => c.luz).length} data-acostamento57={cena.filter(c => c.acostamento).length} data-rotas57={rotas.length}>
      <svg viewBox={`0 0 ${larg} 120`} role="img" aria-label={`A estrada: ${legenda}`}>
        {/* as rotas do ano: de casa (à esquerda) até onde a viagem foi */}
        <circle className="estrada57__casa" cx="14" cy="16" r="4" />
        {rotas.map((r, k) => {
          const fim = r.rota === 'regiao' ? 120 : r.rota === 'estado' ? 230 : 340, y = 16 + (k % 4) * 9, ate = r.ok ? fim : 14 + (fim - 14) * 0.55;
          return <g key={k} className={`estrada57__rota${r.ok ? '' : ' estrada57__rota--falhou'}`}><path d={`M14 16 Q${(14 + ate) / 2} ${y + 14} ${ate} ${y}`} />{r.ok ? <circle cx={ate} cy={y} r="2.5" /> : <path d={`M${ate - 3} ${y - 3} l6 6 m0 -6 l-6 6`} />}</g>;
        })}
        <rect className="estrada57__pista" x="0" y="86" width={larg} height="14" />
        <line className="estrada57__faixa" x1="0" y1="93" x2={larg} y2="93" />
        <rect className="estrada57__acostamento" x="0" y="100" width={larg} height="8" />
        {cena.map(c => { const at = px; px += largura66(c.carroceria) + 30; return <Veiculo key={c.id} id={c.id} anoFab={pesados57(vida).find(p => p.id === c.id)!.anoFab} c={c.carroceria} x={at} luz={c.luz} acostamento={c.acostamento} />; })}
      </svg>
      <figcaption>{cap(legenda)}.</figcaption>
    </figure>
  );
}

function Cartao({ vida, agir, p }: { vida: Vida; agir: Agir; p: Pesado57 }) {
  const m = modeloPesado57(p.modelo), x = estrada57De(vida)!;
  const vencida = revisaoVencida57(vida, p), deve = dividaDoPesado57(vida, p)?.saldo ?? 0;
  const A = m.artigo === 'a' ? 'A' : 'O';
  return (
    <article className="estrada57__cartao" data-pesado57={p.id}>
      <header><b>{A} {m.nome}</b> <span>de {p.anoFab} · {Math.round(p.km).toLocaleString('pt-BR')} km · vale {dinheiro(valorDoPesado57(vida, p))}</span></header>
      <p className="estrada57__estado">
        Motor em {Math.round(p.motor)}% · pneus em {Math.round(p.pneus)}% · {vencida ? <strong>revisão vencida</strong> : 'revisão em dia'}
        {idadeDoPesado57(vida, p) > 0 && ` · ${idadeDoPesado57(vida, p)} anos de uso`}
      </p>
      {naFrota66(vida, p) ? <p className="estrada57__estado">Na frota do seu negócio: a conta, o motorista e o conserto estão no painel dele, em Trabalho.</p> : p.quebrado ? (
        <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'consertar', id: p.id })}>Pagar o conserto<small className="mesa42__efeito">{dinheiro(p.quebrado.custo)}. Sem isso, não roda.</small></BotaoAcao>
      ) : (
        <>
          <h5 className="estrada57__sub">{m.uso === 'carga' ? 'Os fretes' : 'Os serviços'} de {x.ano} ({12 - x.meses} meses livres)</h5>
          <ul className="estrada57__fretes">
            {fretesDoAno57(vida, p).map(f => (
              <li key={f.id} data-frete57={f.rota}>
                <b>{cap(nomeDaCarga57(f.carga))}</b>, {nomeDaRota57(f.rota)}: {f.meses} meses, {f.km.toLocaleString('pt-BR')} km.
                <table className="estrada57__conta">
                  <tbody>
                    <tr><th scope="row">{m.uso === 'carga' ? 'O frete paga' : 'O serviço paga'}</th><td>{dinheiro(f.bruto)}</td></tr>
                    <tr><th scope="row">Diesel</th><td>− {dinheiro(f.diesel)}</td></tr>
                    <tr><th scope="row">Pedágio</th><td>{f.pedagio ? `− ${dinheiro(f.pedagio)}` : m.uso === 'carga' ? 'pago por quem embarca a carga' : '—'}</td></tr>
                    <tr><th scope="row">Comida e pernoite</th><td>− {dinheiro(f.comida)}</td></tr>
                    {f.deixa > 0 && <tr><th scope="row">O que você deixa de ganhar rodando para os outros</th><td>− {dinheiro(f.deixa)}</td></tr>}
                    <tr className="estrada57__sobra"><th scope="row">Sobra</th><td>{dinheiro(sobraDoFrete57(f))}</td></tr>
                  </tbody>
                </table>
                <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'frete', id: f.id })}>
                  {m.uso === 'carga' ? 'Pegar este frete' : 'Pegar este serviço'}<small className="mesa42__efeito">Gasta {pneuDoFrete57(m, f.km)} pontos de pneu. Quebra no caminho: {emDez(chanceDeQuebra57(vida, p, f.meses))}{vencida ? ' (a revisão está vencida)' : ''}; quebrando, {m.uso === 'carga' ? 'o frete' : 'o serviço'} não é pago.</small>
                </BotaoAcao>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="esp42__linha">
        <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P({ acao: 'revisar', id: p.id })}>Fazer a revisão<small className="mesa42__efeito">{dinheiro(custoDaRevisao57(vida, p))}. Vale por 40 mil km ou 14 meses.</small></BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P({ acao: 'pneus', id: p.id })}>Trocar os pneus<small className="mesa42__efeito">{dinheiro(custoDosPneus57(vida, p))}</small></BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P({ acao: 'vender', id: p.id })}>Vender<small className="mesa42__efeito">Por {dinheiro(valorDoPesado57(vida, p))}, o que vale hoje{deve ? ` (${dinheiro(deve)} vão para quitar o financiamento)` : ''}.</small></BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P({ acao: 'transportadora', id: p.id })}>Usar como capital d{m.uso === 'carga' ? 'a transportadora' : 'a empresa de ônibus'}<small className="mesa42__efeito">O veículo vira {dinheiro(valorDoPesado57(vida, p))} na conta{deve ? `, menos ${dinheiro(deve)} do financiamento` : ''}, para abrir a firma em Negócio próprio.</small></BotaoAcao>
      </div>
    </article>
  );
}

function Caso({ vida, agir }: { vida: Vida; agir: Agir }) {
  const k = casoAberto57(vida);
  if (!k) return null;
  return (
    <section className="estrada57__caso" data-caso57={k.caso.id} aria-label="O caso da estrada">
      <h5>{k.caso.t}</h5>
      <p>{k.caso.x(k.ctx)}</p>
      <div className="jogos42__escolhas">
        {k.caso.o.map(o => <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P({ acao: 'caso', saida: o.id })}>{o.r}<small className="mesa42__efeito">{o.e(k.ctx)}</small></BotaoAcao>)}
      </div>
    </section>
  );
}

/** Aparece para quem tem veículo de trabalho, trabalha na estrada, já tirou uma categoria ou tem um caso à espera. */
export function temEstrada57(vida: Vida): boolean {
  const o = vida.trabalho.atual && ocupacaoOuNula(vida.trabalho.atual.ocupacaoId);
  return pesados57(vida).length > 0 || o?.trilha === 'estrada' || (['C', 'D', 'E'] as Cat57[]).some(c => temCat57(vida, c)) || !!estrada57De(vida)?.caso;
}

export function Estrada57({ vida, agir, sempre }: { vida: Vida; agir: Agir; sempre?: boolean }) {
  const [loja, setLoja] = useState(false);
  const tem = temEstrada57(vida);
  const [aberta, setAberta] = useState(false);
  if (!sempre && !tem) return null;
  const x = estrada57De(vida);
  // Quem ainda não tem nada a ver com a estrada vê só a porta de entrada (uma linha), que abre o resto.
  if (!tem && !aberta) return (
    <section className="estrada57 estrada57--porta" data-estrada57="porta">
      <button type="button" className="estrada57__abrir" aria-expanded={false} onClick={() => setAberta(true)}>A estrada: trabalhar com caminhão, van ou ônibus próprio</button>
    </section>
  );
  return (
    <section className="estrada57" aria-labelledby="estrada57-titulo" data-estrada57>
      <h3 id="estrada57-titulo" className="subtitulo">A estrada</h3>
      <Patio vida={vida} />
      <Caso vida={vida} agir={agir} />
      {/* VIDA 59: quem dirige ônibus de empresa tem o seu ano (a linha, a escala, o livro). */}
      <Onibus59 vida={vida} agir={agir} />
      {pesados57(vida).map(p => <Cartao key={p.id} vida={vida} agir={agir} p={p} />)}
      <h4 className="estrada57__sub">A habilitação</h4>
      <Habilitacao66 vida={vida} agir={agir} />
      <button type="button" className="estrada57__abrir" aria-expanded={loja} onClick={() => setLoja(!loja)}>{loja ? 'Fechar a loja' : 'Comprar um caminhão, uma van ou um ônibus'}</button>
      {loja && <Pesados69 vida={vida} agir={agir} />}
      {!!x?.livro.length && (
        <details className="estrada57__livro">
          <summary>Os anos de estrada</summary>
          <ul>{x.livro.slice().reverse().map(l => <li key={l.ano}>{l.ano}: {l.fretes} {l.fretes === 1 ? 'frete' : 'fretes'}, {Math.round(l.km).toLocaleString('pt-BR')} km, {dinheiro(l.liquido)} de sobra{l.quebras ? `, ${l.quebras} ${l.quebras === 1 ? 'quebra' : 'quebras'}` : ''}.</li>)}</ul>
        </details>
      )}
    </section>
  );
}
export default Estrada57;
