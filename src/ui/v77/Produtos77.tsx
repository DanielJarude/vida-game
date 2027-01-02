/**
 * VIDA 77 · OS PRODUTOS DA EMPRESA, para jogar: o que está à venda (desenhado, com o que vendeu e o que sobrou), um aberto
 * por vez (vendas por ano, melhorar, preço, continuar ou parar), o lançamento de um novo e o que já saiu de linha.
 * As regras e os custos são do motor (`sistemas/empresas129`); a sobra de cada produto, de `v77/produtos77`.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import { disponibilidade } from '../../motor/acoes';
import { podeTentar } from '../../motor/plausibilidade';
import type { Empresa, ProjetoDaEmpresa, Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { catalogoDeProdutos13, catalogoPequeno13, custoEmpresa129, leituraDaAceitacao, leituraDaLinha13, projetosPossiveis } from '../../motor/sistemas/empresas129';
import { NOME_POSICAO_13, POSICOES_13 } from '../../motor/sistemas/empresas13';
import { conselho77, PALAVRA_77, rumo77, somaDosProdutos77 } from '../../motor/v77/produtos77';
import { setorGrande } from '../../motor/dados/empresas129';
import { BotaoAcao } from '../comum';
import { dinheiroCurto } from '../leituraMaterial';
import { Abas67 } from '../v67/Abas67';
import { Bancada77, Desenho77 } from './DesenhoProduto77';
import './produtos77.css';

export type Agir = (a: Acao) => boolean;
export type FazerAcao = (o: Extract<Acao, { tipo: 'empresa129' }>['oque'], alvo?: string) => Acao;
type Linha = { p: ProjetoDaEmpresa; progresso: number; descricao?: string };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const sinal = (x: number) => `${x < 0 ? '− ' : ''}${dinheiroCurto(Math.abs(x))}`;
const emAnos = (anos: number, meses: number) => { const t = Math.ceil(anos + meses / 12); return !Number.isFinite(t) || t > 40 ? 'mais de 40 anos' : t <= 1 ? 'um ano' : `uns ${t} anos`; };
const ultimo = (p: ProjetoDaEmpresa) => p.anos77?.[p.anos77.length - 1];

export function Produtos77({ vida, agir, e, projetos, grande, manda, a }: { vida: Vida; agir: Agir; e: Empresa; projetos: Linha[]; grande: boolean; manda: boolean; a: FazerAcao }) {
  const vivos = projetos.filter(x => x.p.estado === 'ativo' || x.p.estado === 'desenvolvimento'), fora = projetos.filter(x => !vivos.includes(x));
  const [parte, setParte] = useState<'venda' | 'lancar' | 'fora'>(vivos.length || !manda ? 'venda' : 'lancar'), [aberto, setAberto] = useState<string | undefined>();
  const s = somaDosProdutos77(e), maior = Math.max(1, ...vivos.map(x => ultimo(x.p)?.r ?? 0)), id = `prod77-${e.id}`;
  const unidade = setorGrande(e.tipo)?.unidade[0] ?? 'unidade';
  const itens = [{ id: 'venda' as const, rotulo: 'Os produtos', conta: vivos.length }, ...(manda ? [{ id: 'lancar' as const, rotulo: 'Lançar um novo' }] : []), ...(fora.length ? [{ id: 'fora' as const, rotulo: 'Saíram de linha', conta: fora.length }] : [])];
  return (
    <section className="e13-bloco" aria-labelledby={`${id}-t`}>
      <h4 className="e13-titulo" id={`${id}-t`}>Os produtos de {e.nome}</h4>
      {itens.length > 1 && <Abas67 rotulo={`Produtos de ${e.nome}`} itens={itens} atual={parte} aoMudar={setParte} idAba={x => `${id}-aba-${x}`} idPainel={() => `${id}-painel`} />}
      <div id={`${id}-painel`} className="prod77" {...(itens.length > 1 ? { role: 'tabpanel', 'aria-labelledby': `${id}-aba-${parte}` } : {})}>
        {parte === 'venda' && <>
          {s.n > 0 && e.ultimo && <p className="nota">{grande
            ? <>No último ano, os produtos venderam {dinheiroCurto(s.vendas)} e deixaram {sinal(s.sobra)}. Com as contas da casa (equipe, juros, imposto), a empresa fechou em <b>{sinal(e.ultimo.resultado)}</b>.</>
            : <>No último ano, o que a casa lançou trouxe {sinal(s.vendas)} a mais em vendas e deixou {sinal(s.sobra)}. É uma estimativa: a casa com o produto, menos a casa sem ele.</>}</p>}
          {!vivos.length && <p className="nota">{grande ? 'Nada à venda e nada em preparo: sem produto, a empresa só gasta.' : 'Por enquanto, a casa vende só o de sempre.'}</p>}
          <ul className="prod77__lista">{vivos.map(x => <Produto key={x.p.id} {...{ vida, agir, e, x, grande, manda, a, maior }} aberto={aberto === x.p.id} abrir={() => setAberto(aberto === x.p.id ? undefined : x.p.id)} />)}</ul>
        </>}
        {parte === 'lancar' && manda && (grande ? <CatalogoGrande vida={vida} agir={agir} e={e} a={a} unidade={unidade} /> : <CatalogoPequeno vida={vida} agir={agir} e={e} a={a} />)}
        {parte === 'fora' && <ul className="prod77__fora">{fora.map(({ p }) => { const t = (p.anos77 ?? []).reduce((n, y) => n + y.l, 0); return <li key={p.id}><b>{p.nome}</b> <span className="nota">{p.estado === 'fracassado' ? 'Não deu certo no desenvolvimento.' : 'Fora de linha.'} Custou {dinheiroCurto(p.investido)}{p.anos77?.length ? ` e deixou ${sinal(t)} nos anos guardados` : ''}.</span></li>; })}</ul>}
      </div>
    </section>
  );
}

const ABAS = [['vendas', 'Vendas'], ['melhorar', 'Melhorar'], ['preco', 'Preço e público'], ['parar', 'Continuar ou parar']] as const;
type Aba = (typeof ABAS)[number][0];

function Produto({ vida, agir, e, x, grande, manda, a, maior, aberto, abrir }: { vida: Vida; agir: Agir; e: Empresa; x: Linha; grande: boolean; manda: boolean; a: FazerAcao; maior: number; aberto: boolean; abrir: () => void }) {
  const { p, progresso, descricao } = x, r = rumo77(p), u = ultimo(p), ativo = p.estado === 'ativo', l = ativo ? leituraDaLinha13(vida, e, p) : undefined;
  const [aba, setAba] = useState<Aba>('vendas'), [certeza, setCerteza] = useState(false), id = `prod77-${p.id}`, conselho = conselho77(p, l?.envelhece);
  const abas = ABAS.filter(([k]) => (k === 'vendas' ? true : manda && (k === 'parar' || (ativo && (k === 'melhorar' || (grande && !!l))))));
  const anos = (p.anos77 ?? []).slice().reverse(), topo = Math.max(1, ...anos.map(y => Math.abs(y.r)));
  return (
    <li className="prod77__item" data-rumo={r}>
      <button type="button" className="prod77__abre" aria-expanded={aberto} aria-controls={`${id}-d`} onClick={abrir}>
        <Bancada77 tipo={e.tipo} p={p} progresso={progresso} maior={maior} />
        <span className="prod77__texto"><b>{p.nome}</b>
          <span className="prod77__rumo">{PALAVRA_77[r]}</span>
          <span className="nota">{r === 'obra' ? `${Math.round(progresso * 100)}% pronto. Gastou ${dinheiroCurto(p.investido)} de ${dinheiroCurto(p.orcamento)}.` : u ? `${grande ? 'Vendeu' : 'Trouxe'} ${sinal(u.r)} e deixou ${sinal(u.l)} em ${u.a}.` : 'Ainda sem um ano de vendas.'}</span></span>
      </button>
      {aberto && <div id={`${id}-d`} className="prod77__dentro">
        {(conselho || descricao) && <p className="nota">{conselho || descricao}</p>}
        {abas.length > 1 && <Abas67 nivel={3} rotulo={`Sobre ${p.nome}`} itens={abas.map(([k, rotulo]) => ({ id: k, rotulo: k === 'parar' && !ativo ? 'Cancelar' : rotulo }))} atual={aba} aoMudar={setAba} idAba={k => `${id}-aba-${k}`} idPainel={() => `${id}-painel`} />}
        <div id={`${id}-painel`} className="prod77__painel" {...(abas.length > 1 ? { role: 'tabpanel', 'aria-labelledby': `${id}-aba-${aba}` } : {})}>
          {aba === 'vendas' && <>
            {anos.length > 0 ? <ul className="prod77__anos" aria-label="Ano a ano">{anos.map(y => <li key={y.a}><b>{y.a}</b><span className="prod77__barra" aria-hidden="true"><i style={{ width: `${Math.max(2, Math.abs(y.r) / topo * 100)}%` }} /></span><span>{grande ? 'vendeu' : 'trouxe'} {sinal(y.r)}</span><span className={y.l < 0 ? 'perda' : 'ganho'}>{y.l < 0 ? 'perdeu' : 'deixou'} {dinheiroCurto(Math.abs(y.l))}</span></li>)}</ul> : <p className="nota">{ativo ? 'O primeiro ano de vendas ainda não fechou.' : 'As vendas começam quando ficar pronto.'}</p>}
            <dl className="e13-ficha e13-ficha--linha">
              <div><dt>Já custou</dt><dd>{dinheiroCurto(p.investido)}</dd></div>
              {ativo && <div><dt>O público recebeu</dt><dd>{cap(leituraDaAceitacao(p.aceitacao ?? 50))}</dd></div>}
              {l && <><div><dt>De cada 100 vendidos, ficam</dt><dd>{Math.round(l.margem * 100)}</dd></div>
                <div><dt>Versão</dt><dd>{l.versao}ª{l.anosDaVersao ? ` · há ${l.anosDaVersao} ${l.anosDaVersao > 1 ? 'anos' : 'ano'}` : ''}</dd></div>
                <div><dt>Concorrência</dt><dd>{cap(l.concorrencia)}</dd></div>
                {l.fatia !== undefined && <div><dt>Fatia do mercado</dt><dd>{(l.fatia * 100).toFixed(l.fatia < 0.01 ? 2 : 1).replace('.', ',')}%</dd></div>}</>}
            </dl>
            {(p.marcos?.length ?? 0) > 0 && <details className="detalhes"><summary>A história dele</summary><ul className="prod77__marcos">{p.marcos!.slice(-6).reverse().map((m, k) => <li key={k}><b>{anoDe(m.t)}</b> {m.texto}</li>)}</ul></details>}
          </>}
          {aba === 'melhorar' && <div className="grupo-acoes">
            <BotaoAcao vida={vida} acao={a('melhorar', p.id)} agir={agir}>{`${grande ? 'Lançar versão nova' : 'Renovar'} (${dinheiroCurto(custoEmpresa129(vida, e, 'melhorar', p.id))})`}<small>O produto volta a ser novidade. O público pode gostar mais, ou menos.</small></BotaoAcao>
            {grande && l && <>
              <BotaoAcao vida={vida} acao={a('qualidade', p.id)} agir={agir}>{`Investir em qualidade (${dinheiroCurto(custoEmpresa129(vida, e, 'qualidade', p.id))})`}<small>Hoje, {l.qualidadeTexto}. Agrada mais, e cada unidade custa um pouco mais.</small></BotaoAcao>
              <BotaoAcao vida={vida} acao={a('ampliar', p.id)} agir={agir}>{`Expandir a produção (${dinheiroCurto(custoEmpresa129(vida, e, 'ampliar', p.id))})`}<small>Dá para vender mais, e ocupa mais da fábrica.</small></BotaoAcao></>}
          </div>}
          {aba === 'preco' && l && <>
            <Escolha vida={vida} agir={agir} rotulo={`Preço · hoje, ${l.precoTexto}`} atual=""
              opcoes={[{ id: '-', rotulo: 'Baixar 10%', acao: a('preco', `${p.id}:-`), custo: 0, dica: 'Vende mais e ganha menos em cada venda.' }, { id: '+', rotulo: 'Subir 10%', acao: a('preco', `${p.id}:+`), custo: 0, dica: 'Ganha mais em cada venda e vende menos.' }]} />
            <Escolha vida={vida} agir={agir} rotulo={`Para quem · ${l.publico}`} atual={l.pos}
              opcoes={POSICOES_13.map(k => ({ id: k, rotulo: cap(NOME_POSICAO_13[k]), acao: a('reposicionar', `${p.id}:${k}`), custo: k === l.pos ? 0 : custoEmpresa129(vida, e, 'reposicionar', `${p.id}:${k}`), dica: k === l.posNascenca ? 'O público para quem ele foi feito.' : k === 'premium' ? 'Mais caro e com menos vendas. Pede boa fama ou qualidade.' : k === 'popular' ? 'Mais barato e com mais vendas.' : 'O meio do caminho.' }))} /></>}
          {aba === 'parar' && <>
            <p className="nota">{!ativo ? `Os ${dinheiroCurto(p.investido)} já gastos não voltam. O que falta gastar (${dinheiroCurto(Math.max(0, p.orcamento - p.investido))}) fica no caixa.` : u ? (u.l >= 0 ? `Se parar, acabam os ${dinheiroCurto(u.l)} por ano que ele deixa.` : `Se parar, a empresa deixa de perder ${dinheiroCurto(-u.l)} por ano.`) + (grande ? ' O espaço dele na produção fica livre para outro produto.' : '') : 'Ele ainda não teve um ano inteiro para mostrar quanto vende.'}</p>
            {!certeza ? <div className="grupo-acoes grupo-acoes--linha"><button type="button" className="botao botao--secundario" onClick={() => setAba('vendas')}>{ativo ? 'Continuar vendendo' : 'Seguir com o projeto'}</button><button type="button" className="botao botao--discreto" onClick={() => setCerteza(true)}>{ativo ? 'Parar a produção…' : 'Cancelar o projeto…'}</button></div>
              : <div className="pat-confirmar" role="group" aria-label={`Parar ${p.nome}`}><p className="nota">Não se desfaz. Para voltar, é preciso lançar de novo e pagar outra vez.</p><BotaoAcao vida={vida} acao={a('descontinuar', p.id)} agir={agir}>{ativo ? 'Parar a produção' : 'Cancelar o projeto'}</BotaoAcao><button type="button" className="botao botao--discreto" onClick={() => setCerteza(false)}>Deixar como está</button></div>}
          </>}
        </div>
      </div>}
    </li>
  );
}

/** Uma escolha entre opções (cara de controle: a atual marcada; a indisponível diz por quê; o custo antes). */
export function Escolha({ vida, agir, rotulo, atual, opcoes }: { vida: Vida; agir: Agir; rotulo: string; atual: string; opcoes: { id: string; rotulo: string; acao: Acao; custo: number; dica: string }[] }) {
  const [dica, setDica] = useState<string | undefined>();
  const motivos = opcoes.map(o => (o.id === atual ? undefined : disponibilidade(vida, o.acao))).map(d => (d && !podeTentar(d) ? d.motivo : undefined));
  const bloqueio = [...new Set(motivos.filter((m): m is string => !!m))];
  return (
    <div className="e129-alavanca">
      <p className="e129-alavanca__rotulo">{rotulo}</p>
      <div className="e129-opcoes" role={atual ? 'radiogroup' : 'group'} aria-label={rotulo}>
        {opcoes.map((o, k) => {
          const sel = o.id === atual;
          const pode = !motivos[k];
          return (
            <button key={o.id} type="button" {...(atual ? { role: 'radio', 'aria-checked': sel } : {})} className={`e129-opcao${sel ? ' e129-opcao--atual' : ''}`} aria-disabled={!sel && !pode} title={pode ? o.dica : motivos[k]}
              onMouseEnter={() => setDica(sel ? o.dica : pode ? o.dica : motivos[k])} onFocus={() => setDica(sel ? o.dica : pode ? o.dica : motivos[k])}
              onClick={() => { if (sel) return; if (!pode) { setDica(motivos[k]); return; } setDica(agir(o.acao) ? undefined : motivos[k]); }}>
              <span>{o.rotulo}</span>{o.custo > 0 && !sel && <small>{dinheiroCurto(o.custo)}</small>}
            </button>
          );
        })}
      </div>
      <p className="nota e129-alavanca__dica">{dica ?? (bloqueio.length ? `Indisponível agora: ${bloqueio.join(' ')}` : opcoes.find(o => o.id === atual)?.dica ?? '')}</p>
    </div>
  );
}

/** O catálogo do ramo: famílias, produtos (selecionáveis) e a ficha completa do escolhido — com os dois jeitos de lançar. */
function CatalogoGrande({ vida, agir, e, a, unidade }: { vida: Vida; agir: Agir; e: Empresa; a: FazerAcao; unidade: string }) {
  const cat = catalogoDeProdutos13(vida, e);
  const todos = cat.flatMap(g => g.produtos);
  const [sel, setSel] = useState<string>(() => todos.find(x => !x.jaTem && !x.requer)?.id ?? todos[0]?.id ?? '');
  const f = todos.find(x => x.id === sel);
  const [familia, setFamilia] = useState(() => cat.find(g => g.produtos.some(x => x.id === sel))?.familia ?? cat[0]?.familia ?? '');
  const abrir = (nome: string) => { setFamilia(nome); setSel(cat.find(g => g.familia === nome)!.produtos[0].id); };
  return (
    <div className="e13-catalogo">
      {cat.length > 1 && <Abas67 nivel={3} rotulo="Tipos de produto" itens={cat.map(g => ({ id: g.familia, rotulo: g.familia, conta: g.produtos.length }))} atual={familia} aoMudar={abrir} />}
      <p className="nota">Escolha o que produzir. Com a capacidade que sobra sai mais barato; sem ela, é preciso uma {unidade} nova.</p>
      {cat.filter(g => g.familia === familia).map(g => (
        <fieldset key={g.familia} className="e13-familia">
          <legend className="e13-subtitulo">{g.familia}</legend>
          <div className="e13-produtos">
            {g.produtos.map(x => (
              <button key={x.id} type="button" className={`e13-produto${x.id === sel ? ' e13-produto--sel' : ''}`} aria-pressed={x.id === sel} onClick={() => setSel(x.id)}>
                <svg className="e13-produto__desenho" viewBox="-26 -42 52 44" aria-hidden="true"><Desenho77 tipo={e.tipo} produto={x.id} /></svg>
                <span className="e13-produto__nome">{x.nome}</span>
                <span className="e13-produto__meta">{dinheiroCurto(x.investimento)} · {x.meses} meses{x.jaTem ? ' · já tem' : ''}</span>
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      {f && (
        <div className="e13-escolhido" aria-live="polite">
          <h5 className="e13-subtitulo">{f.nome}</h5>
          <p className="nota">{f.descricao}{f.requer ? ` Precisa antes de ${f.requer.charAt(0).toLowerCase()}${f.requer.slice(1)} pronto.` : ''}</p>
          <dl className="e13-ficha">
            <div><dt>Investimento</dt><dd>{dinheiroCurto(f.investimento)}</dd></div>
            <div><dt>Prazo até vender</dt><dd>{f.meses} meses</dd></div>
            <div><dt>Capacidade que ocupa</dt><dd>{String(Math.round(f.capacidade * 100) / 100).replace('.', ',')} {unidade}</dd></div>
            <div><dt>Faturamento maduro</dt><dd>{dinheiroCurto(f.faturamento)}/ano</dd></div>
            <div><dt>Custos (maduro)</dt><dd>{dinheiroCurto(f.custoAnual)}/ano</dd></div>
            <div><dt>Margem</dt><dd>{Math.round(f.margem * 100)}%</dd></div>
            <div><dt>Se vender o esperado, se paga em</dt><dd>{emAnos(f.investimento / Math.max(1, f.faturamento - f.custoAnual), f.meses)}</dd></div>
            <div><dt>Público</dt><dd>{cap(f.publico)}</dd></div>
            <div><dt>Posicionamento</dt><dd>{cap(f.posicionamento)}</dd></div>
            <div><dt>Preço</dt><dd>{cap(f.preco)}</dd></div>
            <div><dt>Concorrência</dt><dd>{cap(f.concorrencia)}{f.rivais.length ? ` (${f.rivais.join(', ')})` : ''}</dd></div>
            <div><dt>Mercado</dt><dd>{dinheiroCurto(f.mercado)}/ano · {f.potencial}</dd></div>
            <div><dt>Risco</dt><dd>{cap(f.risco)}</dd></div>
          </dl>
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} acao={a('projeto', f.id)} agir={agir} variante="secundario">{`Lançar com a capacidade que sobra (${dinheiroCurto(f.investimento)})`}</BotaoAcao>
            <BotaoAcao vida={vida} acao={a('linha', f.id)} agir={agir} variante="secundario">{`${f.unidadesLinha > 1 ? `${f.unidadesLinha} ${unidade}s novas` : `Nova ${unidade}`} para este produto (${dinheiroCurto(f.custoLinha)})`}</BotaoAcao>
          </div>
        </div>
      )}
    </div>
  );
}

function CatalogoPequeno({ vida, agir, e, a }: { vida: Vida; agir: Agir; e: Empresa; a: FazerAcao }) {
  const cat = catalogoPequeno13(vida, e);
  const outros = projetosPossiveis(vida, e).filter(x => !cat.some(c => c.id === x.id));
  const [sel, setSel] = useState<string>(() => cat.find(x => !x.jaTem)?.id ?? cat[0]?.id ?? '');
  const f = cat.find(x => x.id === sel);
  if (!cat.length && !outros.length) return <p className="nota">Esta casa não lança produtos: o que muda o público é o acervo, os recintos e o que se decide no painel do ramo.</p>;
  return (
    <div className="e13-catalogo">
      {cat.length > 0 && (
        <fieldset className="e13-familia">
          <legend className="e13-subtitulo">Produtos e serviços</legend>
          <div className="e13-produtos">
            {cat.map(x => (
              <button key={x.id} type="button" className={`e13-produto${x.id === sel ? ' e13-produto--sel' : ''}`} aria-pressed={x.id === sel} onClick={() => setSel(x.id)}>
                <svg className="e13-produto__desenho" viewBox="-26 -42 52 44" aria-hidden="true"><Desenho77 tipo={e.tipo} produto={x.id} /></svg>
                <span className="e13-produto__nome">{x.nome}</span>
                <span className="e13-produto__meta">{dinheiroCurto(x.custo)} · {x.meses} meses{x.jaTem ? ' · já tem' : ''}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {f && (
        <div className="e13-escolhido" aria-live="polite">
          <h5 className="e13-subtitulo">{f.nome}</h5>
          <p className="nota">{f.descricao}</p>
          <dl className="e13-ficha">
            <div><dt>Investimento</dt><dd>{dinheiroCurto(f.custo)}</dd></div>
            <div><dt>Prazo</dt><dd>{f.meses} meses</dd></div>
            <div><dt>Se pegar, a procura sobe</dt><dd>até {Math.round(f.ganho * 100)}%</dd></div>
            <div><dt>Custo de cada venda</dt><dd>{f.variavel > 1.001 ? `+${Math.round((f.variavel - 1) * 100)}%` : f.variavel < 0.999 ? `−${Math.round((1 - f.variavel) * 100)}%` : 'o mesmo'}</dd></div>
            <div><dt>Público</dt><dd>{cap(f.publico)}</dd></div>
            <div><dt>Posicionamento</dt><dd>{cap(f.posicionamento)}</dd></div>
            <div><dt>Concorrência</dt><dd>{cap(f.concorrencia)}</dd></div>
            <div><dt>Mercado</dt><dd>{cap(f.potencial)}</dd></div>
            <div><dt>Risco</dt><dd>O público pode não gostar: aí, foi dinheiro perdido</dd></div>
          </dl>
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} acao={a('projeto', f.id)} agir={agir} variante="secundario">{`Lançar (${dinheiroCurto(f.custo)})`}</BotaoAcao>
          </div>
        </div>
      )}
      {outros.length > 0 && (
        <section className="e129-grupo" aria-label="Canais">
          <h5 className="e13-subtitulo">Canais</h5>
          <ul className="e129-lancar">
            {outros.map(x => (
              <li key={x.id}>
                <BotaoAcao vida={vida} acao={a('projeto', x.id)} agir={agir} variante="discreto">{`${x.nome} (${dinheiroCurto(x.custo)})`}</BotaoAcao>
                <p className="nota">{x.descricao} Uns {x.meses} meses até ficar pronto.</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

