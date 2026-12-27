/**
 * Casa: onde se mora, o que é seu, e a vida dentro de casa.
 *
 * A ordem responde, de relance: onde eu moro e com quem (a cena); de quem é
 * a casa e quanto custa (os selos); o que dá para VIVER nela (a festa, a
 * família no domingo, a reforma); o que tenho e o que devo (o balanço); e
 * cada bem como coisa que existe — com estado, história e o que dá para
 * fazer com ele (passear, pegar a estrada, trabalhar com ele, emprestar).
 * Os lugares da cidade (concessionária, banco, abrigo) moram em Cidade.
 */

import { EspacoDaCasa14 } from '../v14/moveis/Moveis14';
import { FichaDoImovel22 } from '../v22/casa/FichaDoImovel22';
import { Estrela } from './Atalhos';
import { FAZERES_EM_CASA, rotuloFazerEmCasa } from '../../motor/sistemas/casaNoDia';
import { disponibilidade } from '../../motor/acoes';
import { daMoedaLocal, emMoedaLocal, moedaDoPais, simboloDaMoeda } from '../../motor/mundo/moeda';
import { useState } from 'react';
import { disponibilidadeUsoCasa, disponibilidadeUsoVeiculo, rotuloUsoCasa, rotuloUsoVeiculo, USOS_CASA, USOS_VEICULO } from '../../motor/sistemas/usos';
import type { Aplicacao, Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { idade } from '../../motor/nucleo';
import { arranjoDaCasa, balanco } from '../../motor/sistemas/dinheiro';
import { moraComFamiliaDeOrigem } from '../../motor/sistemas/domicilio';
import { produto, PALAVRA_RISCO } from '../../motor/dados/investimentos';
import { resultado } from '../../motor/sistemas/investimentos';
import { Acordo66, Inquilino66, Seguro66, Temporada66 } from '../v66/dinheiro/Bens66';
import { BotaoAcao, Secao } from '../comum';
import { CenaDaCasa, DesenhoVeiculo, Evolucao, Icone, ladoDeForaDe, MiniaturaDaCasa } from './material/Desenhos';
import { donoDoLar } from '../../motor/sistemas/lar';
import { estadoDoJardim } from '../../motor/sistemas/casaViva'; // VIDA 38 · bloco 2: o jardim que se vê
import { NOME_FORMA } from '../../motor/dados/bens';
import { Lugar, type QualLugar } from './material/Lugares';
import { dinheiroCheio, dinheiroCurto, formaDoModelo, leituraDaSeguranca, leituraDoLar, leituraDosBens, type LeituraBem } from '../leituraMaterial';
import '../material.css';
import { credito71, nomeDaDivida71 } from '../../motor/eras/base/credito71';
import { sobDemanda } from '../util/sobDemanda';
const DarBem711 = sobDemanda(() => import('../v71/Presentes711').then(m => m.DarBem711));

interface Props { vida: Vida; agir: (a: Acao) => boolean }

export function Casa({ vida, agir }: Props) {
  const i = idade(vida);
  const [lugar, setLugar] = useState<QualLugar | null>(null);
  return (
    <div className="casa material">
      <Lar vida={vida} agir={agir} abrir={setLugar} />
      {/* VIDA 22: a ficha do imóvel (tipo, onde, valor estimado × conta × patrimônio, área, cômodos, melhorias, ocupação, conservação). */}
      {i >= 16 && <FichaDoImovel22 vida={vida} />}
      {i >= 18 && <ViverACasa vida={vida} agir={agir} />}
      {i >= 16 && <OQueTem vida={vida} agir={agir} abrir={setLugar} />}
      {lugar && <Lugar vida={vida} agir={agir} qual={lugar} aoFechar={() => setLugar(null)} trocar={setLugar} />}
    </div>
  );
}

/* ------------------------------------------------------------------ Lar */

export function Lar({ vida, agir, abrir }: Props & { abrir: (l: QualLugar) => void }) {
  const l = leituraDoLar(vida);
  const naFamilia = moraComFamiliaDeOrigem(vida);
  const i = idade(vida);
  return (
    <section className="lar" aria-label="Onde você mora">
      <CenaDaCasa l={l} externo={ladoDeForaDe(donoDoLar(vida)?.lar?.externo, estadoDoJardim(vida))} />
      <div className="lar__texto">
        <p className="folio__kicker">{l.onde}</p>
        <h2 className="lar__frase">{l.frase}</h2>
        {l.selos.length > 0 && (
          <ul className="selos" aria-label="Sobre a casa">
            {l.selos.map((s, k) => <li key={k} className={`selo${s.tom ? ` selo--${s.tom}` : ''}`}>{s.tom === 'ruim' && <span aria-hidden>! </span>}{s.texto}</li>)}
          </ul>
        )}
        {!naFamilia && <EspacoDaCasa14 vida={vida} agir={agir} />}
        {i >= 18 && (
          <div className="lar__acoes">
            <button type="button" className="botao botao--secundario" onClick={() => abrir('alugar')}>{naFamilia ? 'Procurar um lugar para morar' : 'Procurar outro lugar'}</button>
            {!naFamilia && !['casados', 'juntos'].includes(arranjoDaCasa(vida)) && <BotaoAcao vida={vida} acao={{ tipo: 'voltar_pais' }} agir={agir} variante="discreto" ocultarBloqueado>Voltar para a casa da família</BotaoAcao>}
          </div>
        )}
      </div>
    </section>
  );
}

function Seguranca({ s }: { s: ReturnType<typeof leituraDaSeguranca> }) {
  if (s.marca < 0) return null;
  return (
    <div className={`seguranca seguranca--${s.nivel}`} title={s.texto}>
      <span className="escala" aria-hidden>{[0, 1, 2, 3, 4].map(k => <span key={k} className={`escala__marca${k <= s.marca ? ' escala__marca--cheia' : ''}`} />)}</span>
      <span className="seguranca__palavra">{s.palavra}</span>
      <span className="sr-only">: {s.texto}</span>
    </div>
  );
}

/* ------------------------------------------------ O que tem, o que deve */

/** REWORK 12: os bens de um tipo (os imóveis, ou os veículos), cada um como o objeto que é — para as partes do Patrimônio. */
export function BensDoTipo({ vida, agir, tipo }: Props & { tipo: 'imovel' | 'veiculo' }) {
  const bens = leituraDosBens(vida).filter(x => x.tipo === tipo);
  if (!bens.length) return null;
  return <div className="objetos">{bens.map(x => <Objeto key={x.id} vida={vida} agir={agir} b={x} />)}</div>;
}

export function OQueTem({ vida, agir, abrir, semBens }: Props & { abrir: (l: QualLugar) => void; /** REWORK 12: os bens moram nas partes Imóveis e Garagem. */ semBens?: boolean }) {
  const b = balanco(vida);
  const bens = leituraDosBens(vida);
  const seg = leituraDaSeguranca(vida);
  const f = vida.financas;
  const hist = f.historico.map(h => h.ativos - h.obrigacoes);
  const outras = f.dividas.filter(d => !d.bemId);
  const nada = b.ativos <= 0 && b.obrigacoes <= 0;
  const blocos = [
    { id: 'imoveis', rotulo: 'Imóveis', valor: b.imoveis },
    { id: 'veiculos', rotulo: 'Veículos', valor: b.veiculos },
    { id: 'aplicacoes', rotulo: 'Guardado e aplicado', valor: b.aplicacoes },
    { id: 'negocio', rotulo: 'Caixa do negócio', valor: b.negocio },
    { id: 'colecao', rotulo: 'Coleção', valor: b.colecao },
    { id: 'empresas', rotulo: 'Empresas', valor: b.empresas },
    { id: 'conta', rotulo: 'Na conta', valor: Math.max(0, b.conta) }
  ].filter(x => x.valor > 0);
  const deve = [
    { id: 'financiamentos', rotulo: 'Financiamentos', valor: b.financiamentos, tipo: 'financiamento' },
    { id: 'emprestimos', rotulo: 'Empréstimos', valor: b.emprestimos, tipo: 'parcela' },
    { id: 'cartao', rotulo: credito71(vida).rotulo, valor: b.cartao, tipo: 'problema' }
  ].filter(x => x.valor > 0);
  const maior = Math.max(b.ativos, b.obrigacoes, 1);
  return (
    <Secao titulo="O que você tem e o que deve" extra={<Seguranca s={seg} />}>
      {nada ? <p className="nota">{idade(vida) < 18 ? 'Ainda nada no seu nome.' : 'Nada no seu nome — nem dívida.'}</p> : (
        <>
          <div className="balanco" role="group" aria-label={`Tem ${dinheiroCheio(b.ativos)}; deve ${dinheiroCheio(b.obrigacoes)}; descontado, ${dinheiroCheio(b.liquido)}.`}>
            <div className="balanco__coluna">
              <span className="rotulo-pequeno">Tem · {dinheiroCurto(b.ativos)}</span>
              <div className="balanco__pilha" style={{ height: `${Math.max(12, (b.ativos / maior) * 100)}%` }}>
                {blocos.map(x => <div key={x.id} className={`balanco__bloco balanco__bloco--${x.id}`} style={{ flexGrow: x.valor }}><span>{x.rotulo}</span><strong>{dinheiroCurto(x.valor)}</strong></div>)}
              </div>
            </div>
            <div className="balanco__coluna balanco__coluna--deve">
              <span className="rotulo-pequeno">Deve · {dinheiroCurto(b.obrigacoes)}</span>
              {deve.length ? (
                <div className="balanco__pilha" style={{ height: `${Math.max(12, (b.obrigacoes / maior) * 100)}%` }}>
                  {deve.map(x => <div key={x.id} className={`balanco__bloco balanco__bloco--${x.tipo}`} style={{ flexGrow: x.valor }}><span>{x.rotulo}</span><strong>{dinheiroCurto(x.valor)}</strong></div>)}
                </div>
              ) : <p className="nota balanco__nada">Nenhuma dívida.</p>}
            </div>
          </div>
          {b.financiamentos > 0 && <p className="nota">Financiamento é obrigação presa a um bem: enquanto paga, a parte que já é sua cresce.</p>}
          {/* No Patrimônio (semBens) o líquido, a evolução ano a ano e a frase de segurança já estão no Resumo, acima: não se repetem. */}
          {!semBens && <p className="balanco__liquido">Descontado o que deve: <strong>{dinheiroCheio(b.liquido)}</strong> <span className="nota">(patrimônio líquido)</span></p>}
          {!semBens && hist.length >= 3 && <Evolucao valores={hist} rotulo={`Patrimônio líquido ao longo dos últimos ${hist.length} anos: de ${dinheiroCurto(hist[0])} para ${dinheiroCurto(hist[hist.length - 1])}.`} />}
          {!semBens && <p className="nota">{seg.texto}</p>}
        </>
      )}

      {!semBens && bens.some(x => x.tipo === 'imovel') && (
        <div className="objetos">
          {bens.filter(x => x.tipo === 'imovel').map(x => <Objeto key={x.id} vida={vida} agir={agir} b={x} />)}
        </div>
      )}
      {!semBens && bens.some(x => x.tipo === 'veiculo') && (
        <section className="seus-veiculos" aria-labelledby="seus-veiculos">
          <h3 id="seus-veiculos" className="subtitulo">Seus veículos</h3>
          <p className="nota">Manter é o padrão: cada um segue custando (uso, taxas, oficina) e perdendo valor devagar. Vender, usar de outro jeito ou trocar é escolha.</p>
          <div className="objetos">
            {bens.filter(x => x.tipo === 'veiculo').map(x => <Objeto key={x.id} vida={vida} agir={agir} b={x} />)}
          </div>
        </section>
      )}

      <Aplicacoes vida={vida} abrir={abrir} />

      {outras.length > 0 && (
        <div className="dividas">
          <h3 className="subtitulo">Parcelas e dívidas</h3>
          <ul>
            {outras.map(d => (
              <li key={d.id} className={`divida divida--${d.tipo === 'cartao' ? 'problema' : (d.atraso ?? 0) > 0 ? 'atrasada' : 'em-dia'}`}>
                <div>
                  <strong>{nomeDaDivida71(vida, d.descricao)}</strong>
                  <span>{d.tipo === 'cartao' ? `${credito71(vida).aberto}: ${dinheiroCheio(d.saldo)} crescendo com juros${f.negativado ? ' de mora' : ' altos'}.` : `Faltam ${dinheiroCheio(d.saldo)} · ${dinheiroCheio(d.parcela)} por mês${(d.atraso ?? 0) > 0 ? ` · ${Math.ceil(d.atraso!)} ${Math.ceil(d.atraso!) === 1 ? 'mês' : 'meses'} em atraso` : ' · em dia'}.`}</span>
                </div>
              </li>
            ))}
          </ul>
          {/* VIDA 66: três caminhos, com o total de cada um. O botão antigo fica só para o nome sujo sem dívida cara. */}
          <Acordo66 vida={vida} agir={agir} />
          {f.negativado && !outras.some(d => d.tipo === 'cartao' && d.saldo > 0) && <BotaoAcao vida={vida} acao={{ tipo: 'renegociar' }} agir={agir} ocultarBloqueado>Fechar um acordo para limpar o nome</BotaoAcao>}
        </div>
      )}
      {f.negativado && <p className="nota nota--ruim"><span aria-hidden>! </span>O nome está sujo: nada de crédito nem financiamento até acertar (ou até a dívida velha caducar).</p>}
    </Secao>
  );
}

/**
 * Um bem, com o que se faz com ele. VIDA 53: `compacto` (dentro da vitrine da garagem, que já mostra o desenho, o valor
 * e o estado): só o que se faz — o conserto, a revisão, o uso, a venda, a parcela, a história.
 */
export function Objeto({ vida, agir, b, compacto }: Props & { b: LeituraBem; compacto?: boolean }) {
  const [valor, setValor] = useState(0);
  const f = b.financiamento;
  const bem = vida.financas.bens.find(x => x.id === b.id);
  return (
    <article className={`objeto objeto--${b.tipo}${compacto ? ' objeto--compacto' : ''}`}>
      {!compacto && <><div className="objeto__cabeca">
        {b.tipo === 'imovel' ? <span className={`icone-moradia icone-moradia--miniatura icone-moradia--${b.modeloId}`}><MiniaturaDaCasa forma={formaDoModelo(b.modeloId)} fachada={b.fachada} largura={84} rotulo={b.fachada ? `${b.titulo}, ${b.fachada.nome}` : b.titulo} /></span> : b.forma ? <DesenhoVeiculo forma={b.forma} rotulo={`${NOME_FORMA[b.forma]}${b.corNome ? `, ${b.corNome}` : ''}`} largura={72} semente={b.id} versaoId={b.versaoId} cor={b.cor} estado={b.estadoNumero} /> : <Icone nome={b.icone} />}
        <div className="objeto__nome">
          <h3>{b.titulo}</h3>
          <p>{b.meta}</p>
        </div>
      </div>
      <p className="objeto__estado">{b.estado}</p>
      <dl className="objeto__numeros">
        <div><dt>Vale hoje</dt><dd>{dinheiroCurto(b.valor)}</dd></div>
        {f && <div><dt>Falta pagar</dt><dd>{dinheiroCurto(f.saldo)}</dd></div>}
        {f && <div><dt>Parcela</dt><dd>{dinheiroCurto(f.parcela)}/mês · {f.anos} {f.anos === 1 ? 'ano' : 'anos'}</dd></div>}
        {f && <div><dt>Já é seu</dt><dd>{dinheiroCurto(f.suaParte)}</dd></div>}
      </dl></>}
      {compacto && f && <p className="nota">Financiado: faltam {dinheiroCurto(f.saldo)} · parcela de {dinheiroCurto(f.parcela)}/mês · já é seu {dinheiroCurto(f.suaParte)}.</p>}
      {f && f.atraso > 0 && <p className="nota nota--ruim"><span aria-hidden>! </span>{f.atraso} {f.atraso === 1 ? 'mês' : 'meses'} de parcela atrasada.</p>}
      {b.problema && (
        <div className={`objeto__problema${b.problema.grave ? ' objeto__problema--grave' : ''}`}>
          <p><strong>{b.problema.grave ? 'Parado: ' : 'Precisa de conserto: '}</strong>{b.problema.texto}, {dinheiroCheio(b.problema.custo)}{b.problema.adiado ? ` (já adiado ${b.problema.adiado === 1 ? 'uma vez' : `${b.problema.adiado} vezes`})` : ''}.</p>
          <div className="grupo-acoes grupo-acoes--linha">
            {b.tipo === 'veiculo'
              ? <><BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'consertar' }} agir={agir}>Consertar</BotaoAcao><BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'adiar' }} agir={agir} variante="discreto" ocultarBloqueado>Adiar</BotaoAcao><BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'parar' }} agir={agir} variante="discreto" ocultarBloqueado>Deixar parado</BotaoAcao></>
              : <><BotaoAcao vida={vida} acao={{ tipo: 'imovel', bemId: b.id, oque: 'reparar' }} agir={agir}>Reparar</BotaoAcao><BotaoAcao vida={vida} acao={{ tipo: 'imovel', bemId: b.id, oque: 'adiar' }} agir={agir} variante="discreto" ocultarBloqueado>Deixar para depois</BotaoAcao></>}
          </div>
        </div>
      )}
      {/* REWORK 10 · UX-13: o que se faz com o bem (usar, revisar, alugar, renegociar, vender) fica a um toque — o
          inventário se lê como inventário (o objeto, o estado, quanto vale), não como uma parede de botões. */}
      <details className="objeto__fazer" open={compacto || (bem?.tipo === 'imovel' && !!(bem.inquilino66?.vencido || bem.vago66))}>
      <summary className="objeto__fazer-titulo">{b.tipo === 'imovel' ? 'O que fazer com o imóvel' : `O que fazer com ${b.titulo.split(' ')[0]}`}</summary>
      {b.tipo === 'veiculo' && <UsosDoVeiculo vida={vida} agir={agir} bemId={b.id} />}
      {bem?.tipo === 'veiculo' && <><Seguro66 vida={vida} agir={agir} b={bem} /><Temporada66 vida={vida} agir={agir} b={bem} /></>}
      {bem?.tipo === 'imovel' && <Inquilino66 vida={vida} agir={agir} b={bem} />}
      <div className="grupo-acoes grupo-acoes--linha objeto__acoes">
        {b.tipo === 'veiculo' && <BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'revisao' }} agir={agir} variante="discreto" ocultarBloqueado>Fazer a revisão</BotaoAcao>}
        {b.tipo === 'veiculo' && <BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'usar' }} agir={agir} variante="discreto" ocultarBloqueado>Voltar a usar</BotaoAcao>}
        {b.tipo === 'veiculo' && <BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'principal' }} agir={agir} variante="discreto" ocultarBloqueado>Usar no dia a dia</BotaoAcao>}
        {b.tipo === 'veiculo' && <BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'restaurar' }} agir={agir} variante="discreto" ocultarBloqueado>Restaurar</BotaoAcao>}
        {b.tipo === 'veiculo' && <BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'trazer' }} agir={agir} variante="discreto" ocultarBloqueado>Trazer para cá</BotaoAcao>}
        {b.tipo === 'imovel' && <BotaoAcao vida={vida} acao={{ tipo: 'imovel', bemId: b.id, oque: 'morar' }} agir={agir} variante="discreto" ocultarBloqueado>Morar aqui</BotaoAcao>}
        {b.tipo === 'imovel' && <BotaoAcao vida={vida} acao={{ tipo: 'imovel', bemId: b.id, oque: 'alugar' }} agir={agir} variante="discreto" ocultarBloqueado>Alugar sem escolher (preço de mercado)</BotaoAcao>}
        {b.tipo === 'imovel' && <BotaoAcao vida={vida} acao={{ tipo: 'imovel', bemId: b.id, oque: 'retomar' }} agir={agir} variante="discreto" ocultarBloqueado>Pedir o imóvel de volta</BotaoAcao>}
        {f && <BotaoAcao vida={vida} acao={{ tipo: 'renegociar_financiamento', dividaId: f.dividaId }} agir={agir} variante="discreto" ocultarBloqueado>Renegociar a parcela</BotaoAcao>}
        <BotaoAcao vida={vida} acao={{ tipo: 'vender_bem', bemId: b.id }} agir={agir} variante="discreto">Vender</BotaoAcao>
      </div>
      {bem && <DarBem711 vida={vida} agir={agir} bem={bem} />}
      {f && vida.financas.conta > 1000 && (
        <div className="objeto__amortizar">
          <label className="campo">
            <span className="campo__rotulo">Adiantar parcelas</span>
            <input type="number" inputMode="numeric" min={0} step={1000} value={valor ? Math.round(emMoedaLocal(valor)) : ''} placeholder={`valor (${simboloDaMoeda(moedaDoPais())})`} onChange={e => setValor(Math.max(0, Math.round(daMoedaLocal(Number(e.target.value)))))} />
          </label>
          <BotaoAcao vida={vida} acao={{ tipo: 'amortizar', dividaId: f.dividaId, valor }} agir={agir} variante="discreto" aoAgir={() => setValor(0)}>Amortizar</BotaoAcao>
        </div>
      )}
      </details>
      {b.historia.length > 0 && (
        <details className="detalhes objeto__historia">
          <summary>A história {b.tipo === 'imovel' ? 'da casa' : 'dele'}</summary>
          <ol>{b.historia.map((h, k) => <li key={k}><span>{h.ano}</span> {h.texto}</li>)}</ol>
        </details>
      )}
    </article>
  );
}

/** O que dá para viver com um veículo que é seu (além de consertar e vender). */
function UsosDoVeiculo({ vida, agir, bemId }: Props & { bemId: string }) {
  const b = vida.financas.bens.find(x => x.id === bemId);
  if (!b || b.tipo !== 'veiculo') return null;
  const usos = USOS_VEICULO.filter(u => disponibilidadeUsoVeiculo(vida, b, u).ok);
  if (!usos.length) return null;
  return (
    <div className="objeto__usos" aria-label="O que fazer com ele">
      {usos.map(u => <BotaoAcao key={u} vida={vida} acao={{ tipo: 'usar_veiculo', bemId, oque: u }} agir={agir} variante="secundario">{rotuloUsoVeiculo(vida, b, u)}</BotaoAcao>)}
    </div>
  );
}

/* ------------------------------------------------------------- Aplicações */

function Aplicacoes({ vida, abrir }: { vida: Vida; abrir: (l: QualLugar) => void }) {
  const lista = vida.financas.investimentos;
  if (!lista.length) {
    if (idade(vida) < 18) return null;
    return (
      <div className="aplicacoes aplicacoes--vazio">
        <h3 className="subtitulo">Guardado</h3>
        <p className="nota">Nada aplicado. Dinheiro parado na conta perde para a inflação todo ano.</p>
        <button type="button" className="botao botao--secundario" onClick={() => abrir('banco')}>Ver onde guardar</button>
      </div>
    );
  }
  return (
    <div className="aplicacoes">
      <h3 className="subtitulo">Guardado e aplicado</h3>
      {lista.map(a => <CartaoAplicacao key={a.id} a={a} />)}
      <button type="button" className="botao botao--secundario" onClick={() => abrir('banco')}>Pôr ou tirar dinheiro</button>
    </div>
  );
}

function CartaoAplicacao({ a }: { a: Aplicacao }) {
  const p = produto(a.produto);
  const r = resultado(a);
  const pct = a.aportado > 0 ? r / a.aportado : 0;
  const ano = a.retornoAno;
  return (
    <article className="aplicacao">
      <div className="aplicacao__cabeca">
        <h4>{p.nome}</h4>
        <span className="aplicacao__risco"><span className="escala escala--pequena" aria-hidden>{[1, 2, 3, 4, 5].map(k => <span key={k} className={`escala__marca${k <= p.risco ? ' escala__marca--cheia' : ''}`} />)}</span>{PALAVRA_RISCO[p.risco]}</span>
      </div>
      <dl className="objeto__numeros">
        <div><dt>Você pôs</dt><dd>{dinheiroCurto(a.aportado)}</dd></div>
        <div><dt>Vale hoje</dt><dd>{dinheiroCurto(a.valor)}</dd></div>
        <div><dt>{r >= 0 ? 'Ganhou' : 'Perdeu'}</dt><dd className={r >= 0 ? 'ganho' : 'perda'}>{r >= 0 ? '+' : '−'} {dinheiroCurto(Math.abs(r))} <small>({r >= 0 ? '+' : '−'}{Math.abs(Math.round(pct * 100))}%)</small></dd></div>
        {ano !== undefined && <div><dt>No último ano</dt><dd className={ano >= 0 ? 'ganho' : 'perda'}>{ano >= 0 ? 'subiu' : 'caiu'} {Math.abs(Math.round(ano * 1000) / 10).toString().replace('.', ',')}%</dd></div>}
      </dl>
      {a.historico.length >= 3 && <Evolucao valores={a.historico} rotulo={`Evolução de ${p.nome.toLowerCase()}: de ${dinheiroCurto(a.historico[0])} para ${dinheiroCurto(a.valor)}.`} altura={32} />}
      <p className="nota">{a.rendaAno ? `Pagou ${dinheiroCurto(a.rendaAno)} na conta no último ano (${p.renda?.toLowerCase().replace(/\.$/, '')}). ` : p.renda ? '' : 'Não paga renda: o rendimento fica dentro. '}{p.liquidez}</p>
    </article>
  );
}

/* ------------------------------------------------------------ Viver a casa */

/** A casa como lugar de vida: receber gente, juntar a família, reformar (o jeito de cada cômodo é em "A casa por dentro"). */
export function ViverACasa({ vida, agir }: Props) {
  const usos = USOS_CASA.filter(u => disponibilidadeUsoCasa(vida, u).ok || (u === 'reformar' && !!vida.moradia.imovelId));
  // VIDA 12.6: o dia a dia da casa (uma vez por ano cada; o que não cabe na idade nem aparece).
  const dia = FAZERES_EM_CASA.filter(op => disponibilidade(vida, { tipo: 'em_casa', oque: op }).grau !== 'impossivel');
  if (!usos.length && !dia.length) return null;
  return (
    <Secao titulo="A vida dentro de casa">
      {usos.length > 0 && <div className="grupo-acoes grupo-acoes--linha">
        {usos.map(u => <BotaoAcao key={u} vida={vida} acao={{ tipo: 'usar_casa', oque: u }} agir={agir} variante="secundario">{rotuloUsoCasa(vida, u)}</BotaoAcao>)}
      </div>}
      {dia.length > 0 && <>
        <h4 className="casa-dia__titulo">No dia a dia</h4>
        <div className="grupo-acoes grupo-acoes--linha casa-dia">
          {dia.map(op => <span key={op} className="com-estrela"><BotaoAcao vida={vida} acao={{ tipo: 'em_casa', oque: op }} agir={agir} variante="discreto">{rotuloFazerEmCasa(vida, op)}</BotaoAcao><Estrela vida={vida} acao={{ tipo: 'em_casa', oque: op }} rotulo={rotuloFazerEmCasa(vida, op)} /></span>)}
        </div>
      </>}
      {usos.includes('reformar') && <p className="nota">A reforma conserta e renova o imóvel (conservação, valor, padrão). Piso, parede, luz e móveis de cada cômodo se escolhem em A casa por dentro.</p>}
    </Secao>
  );
}

