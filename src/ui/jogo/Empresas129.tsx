/**
 * VIDA 12.9 — A GESTÃO ATIVA (pacote sob demanda): o painel de cada empresa (números, o porquê do ano, o que pede atenção,
 * a evolução, os projetos, as alavancas, a diretoria, o capital), o fundar e o comprar das empresas grandes, e o raio-x
 * financeiro do resumo (disponível × patrimônio × liquidez × renda × fluxo).
 *
 * Nada aqui calcula regra: as leituras, os custos e os bloqueios vêm do motor (`sistemas/empresas129`, `sistemas/fortuna129`).
 */

import { Abas67 } from '../v67/Abas67';
import { useState } from 'react';
import type { CargoExecutivo, DecisaoDaEmpresa13, Empresa, PerfilExecutivo, TipoEmpresa, Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import {
  alavancasDe, aportesPossiveis, cargosPossiveis, custoEmpresa129, decisoesRecentes13, ehGrande, NOME_PORTE, opcaoAtual,
  ofertasDeAquisicao, painelDaEmpresa, planoDeFundacao, precoDaFatia129, setoresAoAlcance
} from '../../motor/sistemas/empresas129';
import { IndicadoresEmpresa14 } from '../v14/empresas/IndicadoresEmpresa14';
import { HistoriaDaEmpresa40 } from '../v40/HistoriaDaEmpresa40';
import { produtosDoSetor13 } from '../../motor/sistemas/empresas13';
import { indicadores, NOME_ESCALA } from '../../motor/sistemas/fortuna129';
import { Planta56 } from '../v56/Desenhos56';
import { DESCRICAO_PERFIL, NOME_CARGO, PERFIL_NO_CARGO, NOME_PERFIL, setorGrande } from '../../motor/dados/empresas129';
import { BotaoAcao } from '../comum';
import { dinheiroCurto } from '../leituraMaterial';
import { Evolucao } from './material/Desenhos';
import { Escolha, Produtos77, type Agir, type FazerAcao } from '../v77/Produtos77';
import '../empresas129.css';

const PERFIS: PerfilExecutivo[] = ['conservador', 'agressivo', 'inovador', 'expansao', 'eficiencia', 'financas'];
const sinal = (x: number) => `${x < 0 ? '− ' : ''}${dinheiroCurto(Math.abs(x))}`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ================================================================ O painel de uma empresa */

/** VIDA 49: a parte do painel que a aba da empresa mostra (sem `parte`, tudo, como antes). */
export type PartePainel49 = 'resumo' | 'produtos' | 'decidir' | 'diretoria' | 'historia';

export function PainelDaEmpresa129({ vida, agir, e, parte }: { vida: Vida; agir: Agir; e: Empresa; parte?: PartePainel49 }) {
  const ver = (x: PartePainel49) => !parte || parte === x;
  const p = painelDaEmpresa(vida, e);
  const manda = e.papel !== 'investidor' && e.estado !== 'encerrada';
  const a: FazerAcao = (oque, alvo) => ({ tipo: 'empresa129', empresaId: e.id, oque, ...(alvo !== undefined ? { alvo } : {}) });
  const recentes = decisoesRecentes13(vida, e);
  return (
    <div className="e129">
      {ver('resumo') && <section className="e13-bloco" aria-labelledby={`e13-numeros-${e.id}`}>
        <h4 className="e13-titulo" id={`e13-numeros-${e.id}`}>Como a empresa está</h4>
        {/* VIDA 14: os números em grupos (o que é seu, o ano, o balanço, a operação). A pequena já os mostra no cartão. */}
        {p.grande && <IndicadoresEmpresa14 vida={vida} e={e} />}
        {p.alertas.length > 0 && (
          <div className="e129-atencao" role="status">
            <p className="rotulo-pequeno">Pede atenção</p>
            <ul>{p.alertas.map(x => <li key={x}>{x}</li>)}</ul>
          </div>
        )}
        {p.causas.length > 0 && (
          <div className="e129-causas">
            <p className="rotulo-pequeno">Por que o último ano foi assim</p>
            <ul>{p.causas.map((c, k) => <li key={k} className={`e129-causa e129-causa--${c.tom}`}><span className="e129-selo">{c.acaso ? 'acaso' : 'escolha'}</span> {c.texto}</li>)}</ul>
          </div>
        )}
        {!p.grande && !p.alertas.length && !p.causas.length && <p className="nota">Nada pedindo atenção. O porquê de cada ano aparece aqui quando ele fechar.</p>}
      </section>}
      {ver('historia') && p.serie.length >= 2 && (
      <section className="e13-bloco" aria-label="Ano a ano">
          <div className="e129-evolucao">
            <p className="rotulo-pequeno">Resultado, ano a ano (desde {p.serie[0].ano})</p>
            <Evolucao valores={p.serie.map(x => x.lucro)} rotulo={`Resultado de ${p.serie[0].ano} a ${p.serie[p.serie.length - 1].ano}: de ${sinal(p.serie[0].lucro)} para ${sinal(p.serie[p.serie.length - 1].lucro)}.`} />
            <details className="detalhes"><summary>Os números de cada ano</summary>
              <div className="pat-rolagem" data-rola-x>
                <table className="pat-tabela"><thead><tr><th scope="col">Ano</th><th scope="col">Faturamento</th><th scope="col">Resultado</th><th scope="col">Valor</th></tr></thead>
                  <tbody>{p.serie.slice(-8).reverse().map(x => <tr key={x.ano}><th scope="row">{x.ano}</th><td>{dinheiroCurto(x.receita)}</td><td className={x.lucro < 0 ? 'perda' : 'ganho'}>{sinal(x.lucro)}</td><td>{dinheiroCurto(x.valor)}</td></tr>)}</tbody></table>
              </div>
            </details>
          </div>
      </section>
      )}

      {ver('decidir') && manda && recentes.length > 0 && <DecisoesRecentes vida={vida} decisoes={recentes} />}

      {ver('produtos') && <Produtos77 vida={vida} agir={agir} e={e} projetos={p.projetos} grande={p.grande} manda={manda} a={a} />}
      {ver('decidir') && <Planta56 unidades={e.unidades} nomeUnidade={setorGrande(e.tipo)?.unidade[0] ?? 'unidade'} ativos={p.projetos.filter(x => x.p.estado === 'ativo').length} emDesenvolvimento={p.projetos.filter(x => x.p.estado === 'desenvolvimento').length}
        qualidade={e.qualidade} preco={e.preco} diretoria={p.diretoria.filter(d => d.cargo !== 'ceo').map(d => NOME_CARGO[d.cargo as keyof typeof NOME_CARGO] ?? d.cargo)} gestao={e.gestao.quem} delegado={p.delegado} divida={(e.corp?.divida ?? 0) > 0} caixa={e.caixa} estado={e.estado} obras={e.corp?.obras?.length ?? 0} />}
      {ver('decidir') && manda && <Decidir vida={vida} agir={agir} e={e} grande={p.grande} delegado={p.delegado} a={a} />}
      {ver('diretoria') && <Diretoria vida={vida} agir={agir} e={e} manda={manda} diretoria={p.diretoria} a={a} />}
      {/* VIDA 40: a linha do tempo (abertura ou compra, aportes, sócios, marcos, crises, venda) e o sucessor. */}
      {ver('historia') && <HistoriaDaEmpresa40 vida={vida} agir={agir} e={e} />}
    </div>
  );
}

/** O que foi decidido há pouco: o que, quanto custou e de onde saiu, o que mudou na hora, o que se espera e o que já aconteceu. */
function DecisoesRecentes({ vida, decisoes }: { vida: Vida; decisoes: DecisaoDaEmpresa13[] }) {
  const [todas, setTodas] = useState(false); // VIDA 77: a última à vista; as outras a um toque
  return (
    <section className="e13-bloco e13-decisoes" aria-label="Decisões recentes">
      <h4 className="e13-titulo">O que você decidiu</h4>
      <ol className="e13-decisoes__lista">
        {decisoes.slice(0, todas ? 5 : 1).map((d, k) => (
          <li key={`${d.t}-${k}`} className="e13-decisao">
            <p className="e13-decisao__cabeca"><strong>{d.titulo}</strong> <span className="e129-selo">{d.t === vida.t ? 'este ano' : anoDe(d.t)}</span></p>
            {d.custo > 0 && <p className="e13-decisao__custo">Custo: <strong>{dinheiroCurto(d.custo)}</strong>{d.pago ? ` — ${[d.pago.caixa && `${dinheiroCurto(d.pago.caixa)} do caixa da empresa`, d.pago.credito && `${dinheiroCurto(d.pago.credito)} de crédito`, d.pago.conta && `${dinheiroCurto(d.pago.conta)} da sua conta`].filter(Boolean).join(', ') || 'a pagar ao longo dos meses'}` : ''}</p>}
            {d.mudou.length > 0 && <ul className="e13-decisao__mudou" aria-label="O que mudou na hora">{d.mudou.map(m => <li key={m}>{m}</li>)}</ul>}
            <p className="nota">{d.esperado}</p>
            <p className={`nota e13-decisao__depois${d.ocorreu ? ' e13-decisao__depois--feito' : ''}`}>{d.ocorreu ? `O que aconteceu: ${d.ocorreu}` : 'O efeito nas vendas aparece no fechamento do ano.'}</p>
          </li>
        ))}
      </ol>
      {decisoes.length > 1 && <button type="button" className="botao botao--discreto" aria-expanded={todas} onClick={() => setTodas(x => !x)}>{todas ? 'Só a última' : `Ver as ${Math.min(5, decisoes.length)} últimas`}</button>}
    </section>
  );
}

const ABAS_GRANDE = [['mercado', 'Mercado e operação'], ['crescer', 'Crescer e financiar'], ['capital', 'Lucro e capital']] as const;
const ABAS_PEQUENA = [['mercado', 'Estratégia'], ['capital', 'Capital']] as const;
type Aba = (typeof ABAS_GRANDE)[number][0];

function Decidir({ vida, agir, e, grande, delegado, a }: { vida: Vida; agir: Agir; e: Empresa; grande: boolean; delegado: boolean; a: FazerAcao }) {
  const [aba, setAba] = useState<Aba>('mercado');
  const alavancas = alavancasDe(e);
  const grupos = [...new Set(alavancas.map(x => x.grupo))], assuntos = grupos.filter(g => g !== 'Finanças');
  const [escolhido, setAssunto] = useState<string>(assuntos[0]), assunto = assuntos.find(g => g === escolhido) ?? assuntos[0]; // VIDA 77: um assunto por vez (eram sete alavancas empilhadas)
  const s = setorGrande(e.tipo);
  const abas = grande ? ABAS_GRANDE : ABAS_PEQUENA;
  const idBase = `e13-decidir-${e.id}`;
  return (
    <section className="e13-bloco e13-decidir" aria-labelledby={`${idBase}-titulo`}>
      <h4 className="e13-titulo" id={`${idBase}-titulo`}>Decisões de {e.nome}</h4>
      <p className="nota e13-descricao">{delegado ? `${e.gestao.nome ?? 'A gestão'} decide no dia a dia (com o juízo e o viés de quem está lá); o que você mudar aqui, a gestão respeita por dois anos.` : 'Você decide a estratégia; a gestão executa. Cada escolha diz o custo antes e mostra o que mudou depois.'}</p>
      {e.gestao.quem === 'contratada' && (
        <div className="e129-delegar">
          <BotaoAcao vida={vida} acao={a('delegar', delegado ? 'nao' : 'sim')} agir={agir} variante="discreto">{delegado ? `Decidir eu mesm${vida.eu.genero === 'feminino' ? 'a' : 'o'}` : 'Delegar a estratégia à gestão'}</BotaoAcao>
        </div>
      )}
      <Abas67 rotulo={`Decisões de ${e.nome}`} itens={abas.map(([id, rot]) => ({ id, rotulo: rot }))} atual={aba} aoMudar={setAba} idAba={id => `${idBase}-aba-${id}`} idPainel={() => `${idBase}-painel`} />
      <div className="e13-painel" role="tabpanel" id={`${idBase}-painel`} aria-labelledby={`${idBase}-aba-${aba}`}>
        {aba === 'mercado' && assuntos.length > 1 && <div className="grupo-acoes grupo-acoes--linha" role="group" aria-label="O assunto">{assuntos.map(g => <button key={g} type="button" className="chip" aria-pressed={g === assunto} onClick={() => setAssunto(g)}>{g}</button>)}</div>}
        {aba === 'mercado' && assuntos.filter(g => g === assunto).map(g => (
          <section key={g} className="e129-grupo" aria-label={g}>
            <h5 className="e13-subtitulo">{g}</h5>
            {alavancas.filter(x => x.grupo === g).map(al => <Alavanca key={al.id} vida={vida} agir={agir} e={e} id={al.id} rotulo={al.rotulo} opcoes={al.opcoes} atual={opcaoAtual(e, al).id} a={a} />)}
          </section>
        ))}
        {aba === 'crescer' && grande && s && (
          <>
            <section className="e129-grupo" aria-label="Crescer">
              <h5 className="e13-subtitulo">Crescer</h5>
              <p className="nota">Uma {s.unidade[0]} sem produto é capacidade parada: para dizer o que ela vai produzir, abra a aba Produtos.</p>
              <div className="grupo-acoes">
                <BotaoAcao vida={vida} acao={a('capacidade')} agir={agir} variante="discreto">{`Mais uma ${s.unidade[0]}, sem produto definido (${dinheiroCurto(custoEmpresa129(vida, e, 'capacidade'))}, ${s.mesesCapacidade} meses)`}</BotaoAcao>
                <BotaoAcao vida={vida} acao={a('concorrente')} agir={agir} variante="discreto">{`Comprar uma concorrente (${dinheiroCurto(custoEmpresa129(vida, e, 'concorrente'))})`}</BotaoAcao>
              </div>
              {(e.corp?.rivais?.length ?? 0) > 0 && <p className="nota">Concorrentes de {e.nome} hoje: {e.corp!.rivais!.join(', ')}.{e.corp?.aquisicoes?.length ? ` Já comprou: ${e.corp.aquisicoes.join(', ')}.` : ''}</p>}
            </section>
            <section className="e129-grupo" aria-label="Financiar">
              <h5 className="e13-subtitulo">Financiar</h5>
              {alavancas.filter(x => x.grupo === 'Finanças').map(al => <Alavanca key={al.id} vida={vida} agir={agir} e={e} id={al.id} rotulo={al.rotulo} opcoes={al.opcoes} atual={opcaoAtual(e, al).id} a={a} />)}
              <div className="grupo-acoes">
                <BotaoAcao vida={vida} acao={a('captar')} agir={agir} variante="discreto">{`Tomar crédito para a empresa (${dinheiroCurto(custoEmpresa129(vida, e, 'captar'))})`}</BotaoAcao>
                <BotaoAcao vida={vida} acao={a('amortizar')} agir={agir} variante="discreto">{`Pagar dívida com o caixa (${dinheiroCurto(custoEmpresa129(vida, e, 'amortizar'))})`}</BotaoAcao>
                <BotaoAcao vida={vida} acao={a('investidores')} agir={agir} variante="discreto">Trazer investidores (a sua parte dilui)</BotaoAcao>
              </div>
            </section>
          </>
        )}
        {aba === 'capital' && (
          <>
            {grande && (
              <section className="e129-grupo" aria-label="O lucro">
                <h5 className="e13-subtitulo">O lucro</h5>
                <p className="nota">{e.distribuir ? 'Hoje: o que passa de uma reserva vira dividendo (a sua parte cai na sua conta).' : 'Hoje: o lucro fica na empresa — caixa para os projetos e para atravessar crise.'}</p>
                <Escolha vida={vida} agir={agir} rotulo="Destino do lucro" atual={e.distribuir ? 'distribuir' : 'reinvestir'}
                  opcoes={[{ id: 'distribuir', rotulo: 'Distribuir dividendos', acao: { tipo: 'empresa', empresaId: e.id, decisao: 'distribuir' }, custo: 0, dica: 'O que passa da reserva vai aos donos.' }, { id: 'reinvestir', rotulo: 'Reinvestir tudo', acao: { tipo: 'empresa', empresaId: e.id, decisao: 'reinvestir' }, custo: 0, dica: 'O lucro fica no caixa da empresa.' }]} />
              </section>
            )}
            <section className="e129-grupo" aria-label="Pôr dinheiro">
              <h5 className="e13-subtitulo">Pôr dinheiro seu</h5>
              <p className="nota">Sai da sua conta e entra no caixa da empresa: aumenta a sua exposição.</p>
              <div className="grupo-acoes grupo-acoes--linha">
                {aportesPossiveis(vida, e).map(x => <BotaoAcao key={x} vida={vida} acao={a('aportar', String(x))} agir={agir} variante="discreto">{`Aportar ${dinheiroCurto(x)}`}</BotaoAcao>)}
              </div>
            </section>
          </>
        )}
      </div>
    </section>
  );
}

function Alavanca({ vida, agir, e, id, rotulo, opcoes, atual, a }: { vida: Vida; agir: Agir; e: Empresa; id: string; rotulo: string; opcoes: { id: string; rotulo: string; descricao: string }[]; atual: string; a: FazerAcao }) {
  return <Escolha vida={vida} agir={agir} rotulo={rotulo} atual={atual} opcoes={opcoes.map(o => ({ id: o.id, rotulo: o.rotulo, acao: a('alavanca', `${id}:${o.id}`), custo: custoEmpresa129(vida, e, 'alavanca', `${id}:${o.id}`), dica: o.descricao }))} />;
}

function Diretoria({ vida, agir, e, manda, diretoria, a }: { vida: Vida; agir: Agir; e: Empresa; manda: boolean; diretoria: ReturnType<typeof painelDaEmpresa>['diretoria']; a: FazerAcao }) {
  const [perfil, setPerfil] = useState<PerfilExecutivo>('conservador');
  const cargos = cargosPossiveis(e);
  return (
    <section className="e13-bloco" aria-labelledby={`e13-diretoria-${e.id}`}>
      <h4 className="e13-titulo" id={`e13-diretoria-${e.id}`}>{ehGrande(e) ? 'A diretoria' : 'A gestão'}</h4>
      <ul className="e129-diretoria">
        {diretoria.map(d => (
          <li key={d.cargo}>
            <span><strong>{NOME_CARGO[d.cargo]}:</strong> {d.nome}{d.perfil ? ` — perfil ${NOME_PERFIL[d.perfil]}` : ''} <span className="nota">· até aqui, {d.leitura}{d.salario ? ` · ${dinheiroCurto(d.salario)}/mês` : ''}</span>
              {d.entrega && <span className={`e129-entrega e129-entrega--${d.entrega.cedo ? 'cedo' : d.entrega.valor >= d.entrega.custo ? 'paga' : d.entrega.valor > 0 ? 'parcial' : 'perde'}`}>{d.entrega.cedo ? 'O que entrega aparece depois de um ano no cargo.' : `No último ano: ${d.entrega.valor >= 0 ? 'cerca de +' : 'cerca de −'}${dinheiroCurto(Math.abs(d.entrega.valor))} no resultado, contra ${dinheiroCurto(d.entrega.custo)} de salário${d.entrega.valor >= d.entrega.custo ? ' — se paga' : d.entrega.valor > 0 ? ' — ainda não se paga' : ' — custa mais do que traz'}.`}{d.entrega.outros.length ? ` ${cap(d.entrega.outros.join(', '))}.` : ''}</span>}
            </span>
            {manda && d.cargo !== 'ceo' && <BotaoAcao vida={vida} acao={a('demitir', d.cargo)} agir={agir} variante="discreto">{`Dispensar (${dinheiroCurto(d.salario * 6)} de rescisão)`}</BotaoAcao>}
          </li>
        ))}
      </ul>
      {manda && (
        <div className="e129-contratar">
          <label className="campo"><span className="campo__rotulo">Perfil de quem contratar</span>
            <select value={perfil} onChange={ev => setPerfil(ev.target.value as PerfilExecutivo)}>
              {PERFIS.map(x => <option key={x} value={x}>{cap(NOME_PERFIL[x])}</option>)}
            </select>
          </label>
          <p className="nota">{cap(DESCRICAO_PERFIL[perfil])}. Rende em: {(['ceo', ...cargos] as (CargoExecutivo | 'ceo')[]).filter(c => PERFIL_NO_CARGO[c][perfil]).map(c => c === 'ceo' ? (ehGrande(e) ? 'presidência' : 'gestão') : NOME_CARGO[c].toLowerCase()).join(', ')}. Fora do lugar, custa e não entrega. Bem escolhido e competente, se paga — o quanto cada um entrega aparece aqui depois de um ano.</p>
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} acao={a('ceo', perfil)} agir={agir} variante="discreto">{e.gestao.quem === 'propria' ? (ehGrande(e) ? 'Contratar um CEO' : 'Contratar uma gestão') : (ehGrande(e) ? 'Trocar o CEO' : 'Trocar a gestão')}</BotaoAcao>
            {cargos.map((c: CargoExecutivo) => <BotaoAcao key={c} vida={vida} acao={a('executivo', `${c}:${perfil}`)} agir={agir} variante="discreto">{`${diretoria.some(d => d.cargo === c) ? 'Trocar' : 'Contratar'}: ${NOME_CARGO[c].toLowerCase()}`}</BotaoAcao>)}
          </div>
          {!cargos.length && <p className="nota">Com uma unidade só, a gestão dá conta. Diretoria é para a rede (duas unidades ou mais) e para as empresas grandes.</p>}
        </div>
      )}
    </section>
  );
}

/* ================================================================ Fundar e comprar */

export function FundarOuAdquirir129({ vida, agir }: { vida: Vida; agir: Agir }) {
  const ramos = setoresAoAlcance(vida);
  const perto = ramos.filter(x => x.perto);
  const [setor, setSetor] = useState<TipoEmpresa | undefined>(perto[0]?.s.id);
  const s = setor ? setorGrande(setor) : undefined;
  const [item, setItem] = useState<string>(s ? produtosDoSetor13(s.id)[0]?.id ?? s.itens[0].id : '');
  const plano = s ? planoDeFundacao(vida, s.id, item, false) : undefined;
  const ofertas = ofertasDeAquisicao(vida);
  const longe = ramos.filter(x => !x.perto).sort((a, b) => a.minimo - b.minimo);
  return (
    <div className="e129-fundar">
      <h3 className="subtitulo">Empresas médias, grandes e bilionárias</h3>
      <p className="nota">Não é a loja da esquina: é capacidade (fábrica, frota, plataforma) e projetos que gastam por anos antes de vender. O valor da empresa não é dinheiro seu; o que você põe é exposição.</p>
      {perto.length > 0 ? (
        <>
          <label className="campo"><span className="campo__rotulo">Ramo</span>
            <select value={setor} onChange={ev => { const x = ev.target.value as TipoEmpresa; setSetor(x); setItem(produtosDoSetor13(x)[0]?.id ?? setorGrande(x)!.itens[0].id); }}>
              {perto.map(x => <option key={x.s.id} value={x.s.id}>{x.s.rotulo} ({NOME_PORTE[x.s.porte]})</option>)}
            </select>
          </label>
          {s && <p className="nota">{s.descricao}</p>}
          {s && (
            <label className="campo"><span className="campo__rotulo">Primeiro produto</span>
              <select value={item} onChange={ev => setItem(ev.target.value)}>
                {[...new Set(produtosDoSetor13(s.id).map(x => x.familia))].map(fam => (
                  <optgroup key={fam} label={fam}>
                    {produtosDoSetor13(s.id).filter(x => x.familia === fam && !s.itens.find(i => i.id === x.item)?.requer).map(x => <option key={x.id} value={x.id}>{x.nome}</option>)}
                  </optgroup>
                ))}
              </select>
            </label>
          )}
          {plano && (
            <>
              <dl className="e129-kpis">
                <div className="e129-kpi"><dt>Capital para fundar</dt><dd>{dinheiroCurto(plano.capital)}</dd></div>
                <div className="e129-kpi"><dt>Até vender</dt><dd>uns {String(plano.anosAteVender).replace('.', ',')} anos</dd></div>
                <div className="e129-kpi"><dt>Consome por ano até lá</dt><dd>{dinheiroCurto(plano.consumoAnual)}</dd></div>
                <div className="e129-kpi"><dt>Maduro, deve faturar</dt><dd>{dinheiroCurto(plano.receitaPrevista)}/ano</dd></div>
              </dl>
              {!plano.disponivel && <p className="nota nota--ruim">{plano.motivo}</p>}
              <div className="grupo-acoes grupo-acoes--linha">
                <BotaoAcao vida={vida} acao={{ tipo: 'fundar129', setor: plano.setor, item: plano.item, comSocio: false }} agir={agir} variante="principal">{`Fundar sozinh${vida.eu.genero === 'feminino' ? 'a' : 'o'} (${dinheiroCurto(plano.capitalDaPessoa)})`}</BotaoAcao>
                <BotaoAcao vida={vida} acao={{ tipo: 'fundar129', setor: plano.setor, item: plano.item, comSocio: true }} agir={agir} variante="secundario">{`Com investidores, meio a meio (${dinheiroCurto(planoDeFundacao(vida, plano.setor, plano.item, true).capitalDaPessoa)})`}</BotaoAcao>
              </div>
            </>
          )}
        </>
      ) : <p className="nota">Nenhum ramo grande cabe no que você tem hoje.</p>}
      {longe.length > 0 && <p className="nota">Fora do alcance por enquanto: {longe.slice(0, 4).map(x => `${x.s.rotulo.toLowerCase()} (a partir de uns ${dinheiroCurto(x.minimo)})`).join(', ')}{longe.length > 4 ? '…' : ''}.</p>}
      {ofertas.length > 0 && (
        <div className="e129-ofertas">
          <h3 className="subtitulo">À venda neste ano</h3>
          <ul className="ofertas">
            {ofertas.map(o => (
              <li key={o.id} className="e129-oferta">
                <p><strong>{o.nome}</strong> <span className="nota">({setorGrande(o.setor)!.rotulo.toLowerCase()})</span></p>
                <p className="nota">Faturou {dinheiroCurto(o.receita)} e {o.lucro >= 0 ? `lucrou ${dinheiroCurto(o.lucro)}` : `perdeu ${dinheiroCurto(-o.lucro)}`} no último ano · dívida de {dinheiroCurto(o.divida)} · {o.linhas.join(', ')}. {o.nota} A empresa toda vale uns {dinheiroCurto(o.preco)}. Quem vende: {o.vendedor}.</p>
                <div className="grupo-acoes grupo-acoes--linha">
                  {o.partes.map(parte => <BotaoAcao key={parte} vida={vida} acao={{ tipo: 'adquirir129', ofertaId: o.id, parte }} agir={agir} variante={parte === 1 ? 'secundario' : 'discreto'}>{parte === 1 ? `Comprar o controle (${dinheiroCurto(o.preco)})` : `Comprar ${Math.round(parte * 100)}% (${dinheiroCurto(precoDaFatia129(o.preco, parte))})`}</BotaoAcao>)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ================================================================ O raio-x financeiro (resumo) */

/** `semTotais`: o Resumo do Patrimônio já mostra conta, bruto, dívidas, líquido e o mobilizável; aqui ficam só os números que ele não mostra. */
export function RaioX129({ vida, semTotais }: { vida: Vida; semTotais?: boolean }) {
  const x = indicadores(vida);
  return (
    <div className="e129-raiox">
      <p className="rotulo-pequeno">Raio-x · {NOME_ESCALA[x.escala]}</p>
      <p className="e129-raiox__frase">{x.frase}</p>
      <dl className="e129-kpis">
        {!semTotais && <div className="e129-kpi"><dt>Dinheiro na conta</dt><dd>{sinal(x.conta)}</dd></div>}
        <div className="e129-kpi"><dt>À mão em dias</dt><dd>{dinheiroCurto(x.liquidezImediata)}</dd></div>
        {!semTotais && <div className="e129-kpi"><dt>Mobilizável em semanas</dt><dd>{dinheiroCurto(x.liquidez)}</dd></div>}
        {!semTotais && <div className="e129-kpi"><dt>Patrimônio bruto</dt><dd>{dinheiroCurto(x.bruto)}</dd></div>}
        {!semTotais && <div className="e129-kpi e129-kpi--ruim"><dt>Dívidas e obrigações</dt><dd>{x.dividas ? `− ${dinheiroCurto(x.dividas)}` : 'nenhuma'}</dd></div>}
        {!semTotais && <div className="e129-kpi"><dt>Patrimônio líquido</dt><dd>{sinal(x.liquido)}</dd></div>}
        <div className="e129-kpi"><dt>Renda recorrente</dt><dd>{dinheiroCurto(x.rendaAno)}/ano</dd></div>
        {x.fluxo && <div className={`e129-kpi${x.fluxo.saldo < 0 ? ' e129-kpi--ruim' : ' e129-kpi--bom'}`}><dt>Fluxo de caixa ({x.fluxo.ano})</dt><dd>{sinal(x.fluxo.saldo)}</dd></div>}
      </dl>
      <details className="detalhes">
        <summary>De onde vem e onde está</summary>
        {x.renda.length > 0 && <><p className="rotulo-pequeno">O que entra por ano</p><ul className="e129-lista">{x.renda.map(r => <li key={r.rotulo}><span>{r.rotulo}</span><strong>{dinheiroCurto(r.valor)}</strong></li>)}</ul></>}
        {x.fluxo && <p className="nota">No último ano fechado, entraram {dinheiroCurto(x.fluxo.entradas)} e saíram {dinheiroCurto(x.fluxo.saidas)} (sem contar o que só passou da conta para as aplicações).</p>}
        {x.imobilizado.length > 0 && <><p className="rotulo-pequeno">Preso em bens (não é dinheiro disponível)</p><ul className="e129-lista">{x.imobilizado.map(r => <li key={r.rotulo}><span>{r.rotulo}</span><strong>{dinheiroCurto(r.valor)}</strong></li>)}</ul></>}
        {x.exposicao.investido > 0 && <p className="nota">Nas empresas você pôs {dinheiroCurto(x.exposicao.investido)}; a sua parte vale hoje uns {dinheiroCurto(x.exposicao.valor)}{x.exposicao.dividaDasEmpresas ? `, e elas devem ${dinheiroCurto(x.exposicao.dividaDasEmpresas)} (na sua proporção — a dívida é delas, não sua)` : ''}.</p>}
      </details>
    </div>
  );
}
