/**
 * REWORK 12.25 · UI-12.25-01 — O SUBMUNDO NUMA TELA SÓ. Antes, quem tinha anos de histórico via, ao mesmo tempo, "À margem
 * e a Justiça" e "A porta" (a introdução de quem nunca entrou): o processo encerrava o envolvimento, e a tela achava que a
 * pessoa estava "de fora". Agora a tela lê UM estado (`carreiraCriminal.estadoNoSubmundo`: nunca, primeiro contato,
 * ocasional, profissional, de dentro, liderança, saindo, ex — e as condições que se somam: investigado, processado,
 * procurado, foragido, preso) e se organiza em partes, com a divulgação aos poucos:
 *
 *   Visão geral    a situação, o risco e a progressão lado a lado, o que pede atenção, o rumo (escolhido aqui, a qualquer
 *                  hora), o dinheiro do ano por fora, a família
 *   Carreira       o patamar, os marcos, o tempo do ano, as frentes (com as ações e o risco dito antes)
 *   Atividades     as encomendas que chegaram (aceitar, negociar, recusar), as que correm, encomendar a alguém
 *   Contatos       cada pessoa, com o que ela é, quer, deve e lembra — e o que dá para fazer com ela
 *   Organizações   a relação, o posto e a hierarquia, a força, a disputa, o território, o comando
 *   Negócios       os negócios por fora (e a organização própria)
 *   Justiça        a etapa (suspeita → cumprimento), o processo, a estratégia, a audiência, o recurso, o mandado, a pena
 *   Histórico      as anotações, os rumos escolhidos, os marcos, as encomendas que terminaram
 *
 * Quem nunca entrou vê só a porta. Nada aqui ensina coisa alguma: são escolhas e consequências, em palavras.
 */
import { useState } from 'react';
import { fichaVisivel57 } from '../../motor/v57/crime/ficha57';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { BotaoAcao, type ItemDeSubnav } from '../comum';
import { NavDoSubmundo15 } from '../v15/submundo/NavDoSubmundo15';
import { BensDoCrime } from '../v21/crime/BensDoCrime';
import { dinheiroCurto } from '../leituraMaterial';
import { anoDe } from '../../motor/tempo';
import { contrair } from '../../motor/texto';
import { idade } from '../../motor/nucleo';
import { capacidadeDoAno, contasPorFora, estadoNoSubmundo, feitosNoAno, garantirCarreira, leituraDaFamilia, nomeDaCondicao, NOME_DO_ESTADO, NOME_DO_PATAMAR, patamarAtual, tempoDoCaminho, type FonteDoCrime } from '../../motor/sistemas/carreiraCriminal';
import { leituraDasEncomendas, TIPOS, custoDeDelegar, limiteDeDelegadas } from '../../motor/sistemas/encomendas';
import { acoesComContato, rotuloDaAcaoComContato, valorDeFavor } from '../../motor/sistemas/redeCriminal';
import { leituraDosSubordinados, ROTULO_DO_SUBORDINADO, type OqueSubordinado } from '../../motor/sistemas/poderInterno';
import { leituraDasOportunidades, leituraDoMercado, reputacaoAqui } from '../../motor/sistemas/mercadoCriminal';
import { alcanceDoContato, NOME_DO_ALCANCE_DO_CONTATO } from '../../motor/sistemas/submundo';
import { municipio } from '../../motor/dados/lugares';
import { leituraDasOrganizacoes, nomeDaRegiao, regiaoDaPessoa, type OqueOrg } from '../../motor/sistemas/faccoes';
import { etapaAtual, leituraDoProcurado, linhaDaJustica, regrasDoPais, type OqueDefesa } from '../../motor/sistemas/defesa';
import { ROTULO_DO_RUMO, type AcaoDoCrime, type OqueRumo } from '../../motor/sistemas/acoesDoCrime';
import { leituraDaMargem } from '../../motor/sistemas/margem';
import { NOME_DO_PAPEL } from '../../motor/sistemas/submundo';
import { NOME_DO_RAMO } from '../../motor/sistemas/ramos';
import { situacaoNaJustica } from '../../motor/sistemas/justica';
import { FichaDeAntecedentes, FichaDoProcesso } from './Margem';
import { carimboDoCaminho, FrentesDoCaminho, NegociosPorFora } from './Submundo';
import { PainelDaPena } from './Trabalho';
import type { Ramo } from '../../motor/tipos';
import { canais, leituraDaCorrupcao, naoRegularizado, valorDaProposta, type CanalDeCorrupcao } from '../../motor/sistemas/corrupcaoJudicial';
import { alvosPossiveis, condicoesDoServico, intermediario, quemEoIntermediario, SERVICOS, type TipoDeServico } from '../../motor/sistemas/servicosPorFora';
import { mercadosClandestinos } from '../../motor/sistemas/paralelos';
import { MercadoParaleloDaCidade } from './material/LugaresDoLuxo';

export type Parte = 'geral' | 'carreira' | 'atividades' | 'contatos' | 'organizacoes' | 'negocios' | 'mercados' | 'pedidos' | 'justica' | 'historico';
const crime = (acao: AcaoDoCrime): Acao => ({ tipo: 'crime', acao });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const pct = (x: number) => `${Math.round(x * 100)}%`;

export function Medidor({ valor, rotulo, tom }: { valor: number; rotulo: string; tom?: 'risco' | 'progresso' }) {
  return (
    <span className={`svivo-medidor${tom ? ` svivo-medidor--${tom}` : ''}`} role="meter" aria-label={rotulo} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(valor)}>
      <span className="svivo-medidor__cheio" style={{ width: `${Math.max(2, Math.min(100, valor))}%` }} />
    </span>
  );
}

/** A porta (para quem nunca entrou): o que pesa, sem ensinar nada — e o caminho de procurar, se for escolha. */
export function APorta({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  return (
    <>
      <section className="divisao__secao submundo__situacao" aria-labelledby="titulo-submundo-situacao">
        <h2 id="titulo-submundo-situacao" className="secao-fio">A situação</h2>
        <p>Nenhum envolvimento: a ficha está limpa e ninguém do meio sabe o seu nome.</p>
      </section>
      {idade(vida) >= 14 && !vida.justica?.prisao && (
        <section className="divisao__secao submundo__porta" aria-labelledby="titulo-submundo-porta">
          <h2 id="titulo-submundo-porta" className="secao-fio">A porta</h2>
          <p className="nota">O crime não tem vaga nem edital: a porta aparece pela vida — a turma, a necessidade, um contato antigo, o acesso a um dinheiro que não é seu — ou quando você a procura. A decisão é sempre sua.</p>
          <ol className="submundo__pesa" data-entrada55>
            <li><strong>Um contato.</strong> Procure alguém do meio. Nem todo mundo que aparece é quem diz ser.</li>
            <li><strong>Uma carreira.</strong> Com o contato, abrem em “Carreiras” os caminhos que existem na sua cidade e no seu ano: furto, golpe, contrabando, bicho e outros. Os que têm violência pedem 18 anos.</li>
            <li><strong>O primeiro trabalho.</strong> Todo ano chegam trabalhos, com o que pagam e o risco. Nome no meio, trabalhos certos e anos de casa levam ao degrau seguinte.</li>
          </ol>
          <div className="grupo-acoes"><BotaoAcao vida={vida} acao={{ tipo: 'margem', oque: 'procurar_contato' }} agir={agir} variante="discreto">Procurar um contato</BotaoAcao></div>
          <ul className="submundo__pesa">
            <li>Dá para começar pequeno, ganhar prática, contatos e nome — e chegar longe: uma organização, um negócio, o comando.</li>
            <li>O dinheiro é incerto, e só uma parte chega à conta; a exposição cresce com o que se faz — e esfria quando se para.</li>
            <li>Investigação não é processo, processo não é condenação, condenação nem sempre é prisão. Mas a conta pode chegar.</li>
            <li>Quem está perto também sente: a família, o trabalho, os amigos. Sair é possível a qualquer momento.</li>
          </ul>
        </section>
      )}
    </>
  );
}

export function SubmundoVivo({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [parte, setParte] = useState<Parte>('geral');
  const est = estadoNoSubmundo(vida);
  const e = vida.caminhos.envolvimento;
  const j = vida.justica;
  if (!e && !j?.processo && !j?.prisao && !j?.foragido && !(j?.antecedentes.length) && !j?.alternativa) return <><APorta vida={vida} agir={agir} /><PedidosPorFora vida={vida} agir={agir} /><MercadoPorFora vida={vida} agir={agir} /></>;
  const enc = e ? leituraDasEncomendas(vida) : undefined;
  const orgs = e ? leituraDasOrganizacoes(vida) : [];
  const contatos = Object.keys(e?.fichas ?? {}).filter(id => vida.pessoas[id]).length;
  const etapa = etapaAtual(vida);
  const itens: ItemDeSubnav<Parte>[] = [
    { id: 'geral', rotulo: 'Visão geral' },
    ...(e ? [
      { id: 'carreira' as const, rotulo: 'Carreira' },
      { id: 'atividades' as const, rotulo: 'Atividades', conta: (enc?.abertas.length ?? 0) },
      { id: 'contatos' as const, rotulo: 'Contatos', conta: 0, oque: `${contatos} pessoas` },
      { id: 'organizacoes' as const, rotulo: 'Organizações', conta: orgs.filter(o => o.disputa && (o.vinculo === 'integrante' || o.vinculo === 'lideranca')).length },
      { id: 'negocios' as const, rotulo: 'Negócios' }
    ] : []),
    ...(mercadosClandestinos(vida).length ? [{ id: 'mercados' as const, rotulo: 'Mercados paralelos' }] : []),
    ...(idade(vida) >= 18 ? [{ id: 'pedidos' as const, rotulo: 'Pedidos por fora' }] : []),
    { id: 'justica', rotulo: 'Justiça', conta: etapa && etapa.etapa !== 'suspeita' && etapa.etapa !== 'cumprimento' ? 1 : 0 },
    { id: 'historico', rotulo: 'Histórico' }
  ];
  const atual = itens.some(x => x.id === parte) ? parte : 'geral';
  return (
    <div className="svivo">
      <Situacao vida={vida} ir={setParte} />
      {/* VIDA 15: as partes agrupadas pelo que se procura (você no meio, o que se faz, gente e poder, a lei). */}
      <NavDoSubmundo15 itens={itens} atual={atual} aoMudar={setParte} />
      <div role="tabpanel" id="svivo-painel" aria-labelledby={`svivo-aba-${atual}`} className={`svivo__painel svivo__painel--${atual}`} data-parte={atual}>
        {atual === 'geral' && <VisaoGeral vida={vida} agir={agir} />}
        {atual === 'carreira' && <Carreira vida={vida} agir={agir} />}
        {atual === 'atividades' && <Atividades vida={vida} agir={agir} />}
        {atual === 'contatos' && <Contatos vida={vida} agir={agir} />}
        {atual === 'organizacoes' && <Organizacoes vida={vida} agir={agir} />}
        {atual === 'negocios' && <NegociosPorFora vida={vida} agir={agir} ativo={!!e && e.parou === undefined && !j?.prisao} />}
        {atual === 'mercados' && <MercadoPorFora vida={vida} agir={agir} />}
        {atual === 'pedidos' && <PedidosPorFora vida={vida} agir={agir} />}
        {atual === 'justica' && <Justica vida={vida} agir={agir} />}
        {atual === 'historico' && <Historico vida={vida} />}
      </div>
      <p className="sr-only" aria-live="polite">{est.titulo}</p>
    </div>
  );
}

/* ================================================================ a situação (o alto da tela) */

export function Situacao({ vida, ir }: { vida: Vida; ir: (p: Parte) => void }) {
  const est = estadoNoSubmundo(vida);
  const e = vida.caminhos.envolvimento;
  const p = e ? patamarAtual(vida) : 0;
  const c = e ? garantirCarreira(e) : undefined;
  const enc = e ? leituraDasEncomendas(vida) : undefined;
  const etapa = etapaAtual(vida);
  const disputa = e ? leituraDasOrganizacoes(vida).find(o => o.disputa && (o.vinculo === 'integrante' || o.vinculo === 'lideranca')) : undefined;
  const atencao: { texto: string; parte: Parte }[] = [
    ...(enc && enc.abertas.length ? [{ texto: `${enc.abertas.length === 1 ? 'Uma proposta espera' : `${enc.abertas.length} propostas esperam`} resposta`, parte: 'atividades' as Parte }] : []),
    ...(etapa && etapa.etapa !== 'suspeita' ? [{ texto: etapa.frase, parte: 'justica' as Parte }] : []),
    ...(disputa ? [{ texto: `${cap(disputa.nome)}: a liderança está em disputa`, parte: 'organizacoes' as Parte }] : []),
    ...(e && leituraDasOportunidades(vida).length ? [{ texto: leituraDasOportunidades(vida).length === 1 ? 'Uma oportunidade aberta (some em um ano)' : `${leituraDasOportunidades(vida).length} oportunidades abertas`, parte: 'atividades' as Parte }] : [])
  ];
  return (
    <section className="svivo-situacao" aria-labelledby="titulo-svivo">
      <header className="svivo-situacao__cabeca">
        <h2 id="titulo-svivo" className="svivo-situacao__titulo">{NOME_DO_ESTADO[est.estado]}</h2>
        <span className="dossie__carimbo">{carimboDoCaminho(vida)}</span>
      </header>
      {est.condicoes.length > 0 && <ul className="svivo-chips" aria-label="O que se soma a isso">{est.condicoes.map(x => <li key={x} className={`svivo-chip svivo-chip--${x}`}>{nomeDaCondicao(vida, x)}</li>)}</ul>}
      {e && (
        <div className="svivo-duas">
          <div className="svivo-duas__lado">
            <span className="svivo-rotulo">Progressão · {NOME_DO_PATAMAR[p]}</span>
            <Medidor valor={(p + 1) * 20} rotulo={`Patamar: ${NOME_DO_PATAMAR[p]}`} tom="progresso" />
            <span className="svivo-nota">{p < 4 ? `próximo: ${NOME_DO_PATAMAR[p + 1]}` : 'o topo da escala'} · prática {c?.xp ?? 0}</span>
          </div>
          <div className="svivo-duas__lado">
            <span className="svivo-rotulo">Risco · exposição</span>
            <Medidor valor={e.exposicao} rotulo="Exposição às autoridades" tom="risco" />
            <span className="svivo-nota">{e.investigado !== undefined ? 'há uma investigação' : e.exposicao < 25 ? 'pouca gente sabe' : e.exposicao < 55 ? 'gente demais já sabe' : 'é questão de tempo'}</span>
          </div>
        </div>
      )}
      {atencao.length > 0 && (
        <ul className="svivo-atencao" aria-label="Pede atenção">
          {atencao.map((x, k) => <li key={k}><button type="button" className="link" onClick={() => ir(x.parte)}>{x.texto} →</button></li>)}
        </ul>
      )}
    </section>
  );
}

/* ================================================================ visão geral */

const FONTE: Record<FonteDoCrime, string> = { recorrente: 'o que o caminho rendeu', ocasional: 'operações e serviços', negocios: 'negócios por fora', encomendas: 'encomendas', organizacao: 'a parte da organização', investimento: 'posto nos negócios', custos: 'custos do caminho', perdas: 'apreensões, confiscos e multas', corrupcao: 'posto para influenciar a Justiça' };

export function VisaoGeral({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const e = vida.caminhos.envolvimento;
  const j = vida.justica;
  const ativo = !!e && e.parou === undefined && !j?.prisao;
  const m = leituraDaMargem(vida);
  const contas = contasPorFora(vida);
  const fam = leituraDaFamilia(vida);
  const procurado = leituraDoProcurado(vida);
  const ult = e?.rumo?.[e.rumo.length - 1];
  const RUMO: Record<string, string> = { parar: 'parar', mudar: 'mudar de cidade', moita: 'ficar na moita', seguir: 'seguir no ritmo', fundo: 'ir mais fundo', sair_aos_poucos: 'sair aos poucos' };
  const linhasContas = (Object.entries(contas.ano) as [FonteDoCrime, number][]).filter(([, x]) => x);
  return (
    <>
      {j?.prisao && <PainelDaPena vida={vida} agir={agir} />}
      {procurado && <Procurado vida={vida} agir={agir} />}
      {/* VIDA 21: o que veio dos serviços — os bens, o que fazer com cada um, o mercado paralelo (na Visão geral: é onde se cai). */}
      <BensDoCrime vida={vida} agir={agir} />
      {m && (
        <section className="svivo-bloco" aria-labelledby="titulo-svivo-caminho">
          <h3 id="titulo-svivo-caminho" className="svivo-bloco__titulo">{m.titulo}</h3>
          <ul className="margem__linhas">{m.linhas.map((l, k) => <li key={k}>{l}</li>)}</ul>
        </section>
      )}
      {ativo && (
        <section className="svivo-bloco" aria-labelledby="titulo-svivo-rumo">
          <h3 id="titulo-svivo-rumo" className="svivo-bloco__titulo">O rumo</h3>
          <p className="svivo-nota">{e!.saindo !== undefined ? `Saindo aos poucos desde ${anoDe(e!.saindo)}: em ${anoDe(e!.saindo + 12)}, se nada mudar, o caminho fica para trás.` : e!.cautela ? 'Na moita: menos dinheiro, menos exposição.' : e!.nivel === 1 ? 'De vez em quando.' : e!.nivel === 2 ? 'Com frequência.' : 'Fundo: um grupo conta com você.'}{ult ? ` A última escolha (${anoDe(ult.t)}): ${RUMO[ult.escolha]}${ult.motivo && ult.motivo !== 'na tela' ? ` — ${ult.motivo.replace(/_/g, ' ')}` : ''}.` : ''}</p>
          <div className="grupo-acoes">
            {(['moita', 'voltar_ritmo', 'fundo', 'sair_aos_poucos', 'desistir_de_sair'] as OqueRumo[]).map(oque => <BotaoAcao key={oque} vida={vida} acao={crime({ area: 'rumo', oque })} agir={agir} variante={oque === 'sair_aos_poucos' ? 'secundario' : 'discreto'} ocultarImpossivel ocultarBloqueado>{ROTULO_DO_RUMO[oque]}</BotaoAcao>)}
            <BotaoAcao vida={vida} acao={{ tipo: 'parar_por_fora' }} agir={agir} variante="principal" ocultarImpossivel>Largar isso de vez</BotaoAcao>
            <BotaoAcao vida={vida} acao={{ tipo: 'margem', oque: 'procurar_ajuda' }} agir={agir} variante="discreto" ocultarImpossivel>Pedir ajuda para sair</BotaoAcao>
            {e!.nivel >= 2 && <BotaoAcao vida={vida} acao={{ tipo: 'margem', oque: 'negociar_saida' }} agir={agir} variante="discreto" ocultarImpossivel>Negociar a saída com o grupo</BotaoAcao>}
          </div>
        </section>
      )}
      {e && e.parou !== undefined && !j?.prisao && (
        <section className="svivo-bloco" aria-labelledby="titulo-svivo-fora">
          <h3 id="titulo-svivo-fora" className="svivo-bloco__titulo">Fora disso</h3>
          <p className="svivo-nota">O passado não some — mas também não manda. Os contatos de antes ainda lembram de você; voltar seria uma escolha.</p>
          <div className="grupo-acoes"><BotaoAcao vida={vida} acao={{ tipo: 'margem', oque: 'procurar_contato' }} agir={agir} variante="discreto" ocultarImpossivel>Procurar os contatos de antes</BotaoAcao></div>
        </section>
      )}
      {(linhasContas.length > 0 || ativo) && (
        <section className="svivo-bloco" aria-labelledby="titulo-svivo-contas">
          <h3 id="titulo-svivo-contas" className="svivo-bloco__titulo">O dinheiro por fora, no último ano</h3>
          {linhasContas.length ? (
            <dl className="svivo-contas">
              {linhasContas.map(([f, x]) => <div key={f}><dt>{cap(FONTE[f])}</dt><dd className={x < 0 ? 'svivo-contas--sai' : undefined}>{x < 0 ? '− ' : '+ '}{dinheiroCurto(Math.abs(x))}</dd></div>)}
              <div className="svivo-contas__total"><dt>No ano</dt><dd>{contas.totalAno < 0 ? '− ' : '+ '}{dinheiroCurto(Math.abs(contas.totalAno))}</dd></div>
            </dl>
          ) : <p className="svivo-nota">Nada entrou nem saiu por fora no último ano fechado.</p>}
          <p className="svivo-nota">Não é salário: varia de um ano para outro. Está no extrato do ano (Dinheiro e lugares · Dinheiro), numa linha própria.</p>
          {naoRegularizado(vida) >= 20000 && <p className="svivo-nota">Entrou por fora e ainda está "solto" (é o que a Justiça mais facilmente acha): uns {dinheiroCurto(naoRegularizado(vida))}{e?.regularizado ? `; já "posto em ordem": uns ${dinheiroCurto(e.regularizado)}` : ''}.</p>}
          <div className="grupo-acoes"><BotaoAcao vida={vida} acao={crime({ area: 'dinheiro', oque: 'regularizar' })} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Pôr o dinheiro em ordem (ilegal; não protege tudo)</BotaoAcao></div>
        </section>
      )}
      {fam.length > 0 && (
        <section className="svivo-bloco" aria-labelledby="titulo-svivo-familia">
          <h3 id="titulo-svivo-familia" className="svivo-bloco__titulo">A família</h3>
          <ul className="svivo-lista">{fam.map(f => <li key={f.id}><strong>{f.nome}</strong> {f.sabe === 'sabe' ? 'sabe' : 'desconfia'}: {f.postura}.</li>)}</ul>
        </section>
      )}
      {!e && j && <p className="svivo-nota">{situacaoNaJustica(vida) ?? 'O que ficou é a ficha (em Justiça).'}</p>}
    </>
  );
}

function Procurado({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const p = leituraDoProcurado(vida)!;
  return (
    <section className="svivo-bloco svivo-bloco--alerta" aria-labelledby="titulo-svivo-procurado">
      <h3 id="titulo-svivo-procurado" className="svivo-bloco__titulo">{p.titulo}</h3>
      <ul className="svivo-lista">{p.linhas.map((l, k) => <li key={k}>{l}</li>)}</ul>
      <p className="svivo-nota">Chance de ser encontrad{vida.eu.genero === 'feminino' ? 'a' : vida.eu.genero === 'nao_binario' ? 'e' : 'o'} neste ano: <strong>{pct(p.risco)}</strong>.</p>
      <div className="grupo-acoes">
        <BotaoAcao vida={vida} acao={crime({ area: 'justica', oque: 'mudar_endereco' })} agir={agir} variante="secundario" ocultarImpossivel>Mudar de endereço</BotaoAcao>
        <BotaoAcao vida={vida} acao={crime({ area: 'justica', oque: 'abrigo' })} agir={agir} variante="discreto" ocultarImpossivel>Aceitar o abrigo de quem tem presença por aqui</BotaoAcao>
        <BotaoAcao vida={vida} acao={crime({ area: 'justica', oque: 'apresentar_se' })} agir={agir} variante="discreto" ocultarImpossivel>Apresentar-se à Justiça (com um advogado, se der)</BotaoAcao>
        <BotaoAcao vida={vida} acao={{ tipo: 'prisao', oque: 'entregar_se' }} agir={agir} variante="discreto" ocultarImpossivel>Entregar-se à Justiça</BotaoAcao>
      </div>
    </section>
  );
}

/* ================================================================ carreira */

function Carreira({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const e = vida.caminhos.envolvimento!;
  const c = garantirCarreira(e);
  const p = patamarAtual(vida);
  const tempo = tempoDoCaminho(vida);
  return (
    <>
      <section className="svivo-bloco" aria-labelledby="titulo-svivo-patamar">
        <h3 id="titulo-svivo-patamar" className="svivo-bloco__titulo">A escala</h3>
        <ol className="svivo-escada" aria-label="Os patamares do caminho">
          {NOME_DO_PATAMAR.map((n, k) => <li key={n} className={`svivo-escada__degrau${k === p ? ' svivo-escada__degrau--atual' : k < p ? ' svivo-escada__degrau--feito' : ''}`} aria-current={k === p ? 'step' : undefined}>{cap(n)}</li>)}
        </ol>
        <p className="svivo-nota">{['Os trabalhos são pequenos e os ganhos, modestos: é tempo de aprender e de fazer nome.', 'Os contratos melhoram; o meio já conhece você.', 'Gente, negócios e organizações contam com você — e as receitas crescem com isso.', 'Você comanda gente, recursos e decisões: o dinheiro é outro, a responsabilidade também.', 'A escala é a de quem tem muito: as oportunidades são grandes, os riscos também.'][p]}</p>
        {c.principal !== undefined && <p className="svivo-nota"><strong>O crime é a ocupação principal</strong> desde {anoDe(c.principal)}.</p>}
        <p className="svivo-nota">Neste ano: {feitosNoAno(vida)} de {capacidadeDoAno(vida)} trabalhos que cabem na sua semana{tempo ? ` · o caminho ocupa ${tempo.noites} ${tempo.noites === 1 ? 'noite' : 'noites'}${tempo.sabado ? ' e o sábado à tarde' : ''} (Minha semana)` : ''}.</p>
      </section>
      <div className="dossie svivo-dossie"><FrentesDoCaminho vida={vida} agir={agir} /></div>
      {c.marcos.length > 0 && (
        <section className="svivo-bloco" aria-labelledby="titulo-svivo-marcos">
          <h3 id="titulo-svivo-marcos" className="svivo-bloco__titulo">Os marcos</h3>
          <ol className="sub-diario">{c.marcos.slice(-6).reverse().map((x, k) => <li key={k} className="sub-diario--bom"><span className="margem__ano">{anoDe(x.t)}</span> {x.texto}</li>)}</ol>
        </section>
      )}
    </>
  );
}

/* ================================================================ atividades e encomendas */

export function Atividades({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const l = leituraDasEncomendas(vida);
  const e = vida.caminhos.envolvimento!;
  const ativos = Object.entries(e.fichas ?? {}).filter(([id, f]) => vida.pessoas[id]?.vivo && f.afastado === undefined && f.traiu === undefined && f.confianca >= 30);
  const [quem, setQuem] = useState<string>(ativos[0]?.[0] ?? '');
  const ramo: Ramo = (e.fichas?.[quem]?.especialidade ?? 'furtos');
  const [tipo, setTipo] = useState<string>(TIPOS[ramo][0].id);
  const tipoValido = TIPOS[ramo].some(x => x.id === tipo) ? tipo : TIPOS[ramo][0].id;
  const ops = leituraDasOportunidades(vida);
  const mercado = leituraDoMercado(vida);
  return (
    <>
      <section className="svivo-bloco" aria-labelledby="titulo-svivo-momento">
        <h3 id="titulo-svivo-momento" className="svivo-bloco__titulo">O momento, aqui</h3>
        <p className="svivo-nota">{contrair(`Em ${municipio(vida.moradia.municipioId).nome}, a procura ${mercado.map(m => `em ${NOME_DO_RAMO[m.ramo].toLowerCase()} está ${m.nome}`).join('; ')}. O seu nome aqui: ${reputacaoAqui(vida) >= 60 ? 'conhecido e respeitado' : reputacaoAqui(vida) >= 30 ? 'conhecido' : reputacaoAqui(vida) >= 10 ? 'pouco conhecido' : 'quase ninguém sabe quem você é'}.`)}</p>
        {ops.length > 0 && (
          <ul className="svivo-cartoes">
            {ops.map(o => (
              <li key={o.id} className="svivo-cartao">
                <p className="svivo-cartao__titulo">{o.texto}</p>
                <dl className="svivo-contas">
                  <div><dt>Paga</dt><dd>{dinheiroCurto(o.valor)}</dd></div>
                  <div><dt>Chance de dar certo</dt><dd>{pct(o.chance)}</dd></div>
                  <div><dt>Se der errado</dt><dd>exposição +{o.risco}</dd></div>
                  <div><dt>Vale até</dt><dd>{anoDe(o.prazo)}</dd></div>
                </dl>
                <div className="grupo-acoes">
                  <BotaoAcao vida={vida} acao={crime({ area: 'oportunidade', id: o.id, oque: 'aceitar' })} agir={agir} variante="secundario" semAviso>Aceitar</BotaoAcao>
                  <BotaoAcao vida={vida} acao={crime({ area: 'oportunidade', id: o.id, oque: 'recusar' })} agir={agir} variante="discreto">Deixar passar</BotaoAcao>
                </div>
              </li>
            ))}
          </ul>
        )}
        {!ops.length && <p className="svivo-nota">Nenhuma oportunidade fora do comum agora. Elas aparecem com o mundo: uma rival que enfraquece, a procura que sobe, um espaço que fica vazio.</p>}
      </section>
      <section className="svivo-bloco" aria-labelledby="titulo-svivo-propostas">
        <h3 id="titulo-svivo-propostas" className="svivo-bloco__titulo">Propostas que chegaram</h3>
        {!l.abertas.length && <p className="svivo-nota">Nenhuma agora. As propostas chegam pelos contatos de confiança, pela organização e pelo nome que você tem no meio — conversar com as pessoas ajuda.</p>}
        <ul className="svivo-cartoes">
          {l.abertas.map(x => (
            <li key={x.id} className={`svivo-cartao svivo-cartao--g${x.gravidade}`}>
              <p className="svivo-cartao__titulo">{cap(x.nome)}</p>
              <p className="svivo-nota">{x.de ? `De ${x.de} · ` : ''}{x.ramo.toLowerCase()} · {['', 'pequeno', 'médio', 'grande'][x.gravidade]} · vale até {anoDe(x.prazo)}</p>
              {/* VIDA 27 · §10: o pedido com contexto — o quê e onde, por que você, e o que pesa se recusar. */}
              {x.alvo && <p className="svivo-nota"><strong>O quê:</strong> {x.alvo}.</p>}
              {x.porque && <p className="svivo-nota"><strong>Por que agora:</strong> {x.porque}.</p>}
              {x.seRecusar && <p className="svivo-nota"><strong>Se recusar:</strong> {x.seRecusar}.</p>}
              <dl className="svivo-contas">
                <div><dt>Paga</dt><dd>{dinheiroCurto(x.valor)}</dd></div>
                <div><dt>Chance de dar certo</dt><dd>{pct(x.chance)}</dd></div>
                <div><dt>Se der errado</dt><dd>exposição +{x.risco} (às vezes menos: errar nem sempre aparece)</dd></div>
              </dl>
              <div className="grupo-acoes">
                <BotaoAcao vida={vida} acao={crime({ area: 'encomenda', oque: 'aceitar', id: x.id })} agir={agir} variante="secundario" semAviso>Aceitar</BotaoAcao>
                {!x.negociada && <BotaoAcao vida={vida} acao={crime({ area: 'encomenda', oque: 'negociar', id: x.id })} agir={agir} variante="discreto">Negociar</BotaoAcao>}
                <BotaoAcao vida={vida} acao={crime({ area: 'encomenda', oque: 'recusar', id: x.id })} agir={agir} variante="discreto">Recusar</BotaoAcao>
              </div>
            </li>
          ))}
        </ul>
        <p className="svivo-nota">Neste ano: {feitosNoAno(vida)} de {capacidadeDoAno(vida)} trabalhos que cabem na sua semana.</p>
      </section>
      <section className="svivo-bloco" aria-labelledby="titulo-svivo-encomendar">
        <h3 id="titulo-svivo-encomendar" className="svivo-bloco__titulo">Encomendar a alguém</h3>
        <p className="svivo-nota">Você não precisa fazer tudo: encomendar é pagar adiantado e esperar um ano. Quem faz pode errar — ou sumir com o dinheiro, se não confiar em você. Até {limiteDeDelegadas(vida)} ao mesmo tempo, no seu patamar.</p>
        {l.correndo.length > 0 && <ul className="svivo-lista">{l.correndo.map(x => <li key={x.id}><strong>{cap(x.nome)}</strong>, com {x.de}: {pct(x.chance)} de chance; o resultado chega em {anoDe(x.prazo)}{x.retorno ? ` (pode render ${dinheiroCurto(x.retorno)})` : ''}.</li>)}</ul>}
        {ativos.length > 0 ? (
          <div className="svivo-form">
            <label className="campo"><span className="campo__rotulo">Quem</span>
              <select value={quem} onChange={ev => setQuem(ev.target.value)}>{ativos.map(([id, f]) => <option key={id} value={id}>{vida.pessoas[id].nome} ({NOME_DO_PAPEL[f.papel]}, {NOME_DO_RAMO[f.especialidade].toLowerCase()})</option>)}</select>
            </label>
            <label className="campo"><span className="campo__rotulo">O quê</span>
              <select value={tipoValido} onChange={ev => setTipo(ev.target.value)}>{TIPOS[ramo].map(t => <option key={t.id} value={t.id}>{cap(t.nome)}</option>)}</select>
            </label>
            <BotaoAcao vida={vida} acao={crime({ area: 'encomenda', oque: 'delegar', pessoaId: quem, trabalho: tipoValido })} agir={agir} variante="secundario">{`Encomendar (uns ${dinheiroCurto(custoDeDelegar(vida, tipoValido))} adiantados)`}</BotaoAcao>
          </div>
        ) : <p className="svivo-nota">Ninguém de confiança para isso agora.</p>}
      </section>
      {l.passadas.length > 0 && (
        <details className="svivo-detalhes">
          <summary>O que terminou ({l.passadas.length})</summary>
          <ul className="svivo-lista">{l.passadas.map(x => <li key={x.id}><strong>{cap(x.nome)}</strong>{x.de ? ` (${x.de})` : ''}: {x.resultado ?? (x.estado === 'recusada' ? 'recusada' : x.estado)}</li>)}</ul>
        </details>
      )}
    </>
  );
}

/* ================================================================ contatos */

const INTERESSE: Record<string, string> = { dinheiro: 'quer dinheiro', subir: 'quer subir no meio', sair: 'quer sair disso', familia: 'pensa na família', vinganca: 'tem uma conta a acertar', seguranca: 'quer segurança' };

export function Contatos({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const e = vida.caminhos.envolvimento!;
  const xs = Object.entries(e.fichas ?? {}).filter(([id]) => vida.pessoas[id]).map(([id, f]) => ({ id, f, p: vida.pessoas[id], ativo: vida.pessoas[id].vivo && f.afastado === undefined && f.traiu === undefined }))
    .sort((a, b) => Number(b.ativo) - Number(a.ativo) || b.f.confianca - a.f.confianca);
  if (!xs.length) return <p className="svivo-nota">Ninguém do caminho tem ficha ainda.</p>;
  return (
    <ul className="svivo-cartoes">
      {xs.map(({ id, f, p, ativo }) => {
        const org = f.organizacao ? e.organizacoes?.find(o => o.id === f.organizacao)?.nome : undefined;
        const fav = f.favores ?? 0;
        return (
          <li key={id} className={`svivo-cartao${ativo ? '' : ' svivo-cartao--fora'}`}>
            <p className="svivo-cartao__titulo">{p.nome}</p>
            <p className="svivo-nota">{NOME_DO_PAPEL[f.papel]} · {NOME_DO_RAMO[f.especialidade].toLowerCase()}{org ? ` · ${org}` : ''}{!p.vivo ? ' · morreu' : f.traiu !== undefined ? ' · falou demais' : f.afastado !== undefined ? ' · afastou-se' : ''}{p.vivo && p.municipioId !== vida.moradia.municipioId ? ` · em ${municipio(p.municipioId).nome} (${NOME_DO_ALCANCE_DO_CONTATO[alcanceDoContato(vida, id)]})` : ''}</p>
            {ativo && (
              <div className="svivo-duas">
                <div className="svivo-duas__lado"><span className="svivo-rotulo">Confiança</span><Medidor valor={f.confianca} rotulo={`Confiança de ${p.nome}`} tom="progresso" /></div>
                <div className="svivo-duas__lado"><span className="svivo-rotulo">Amizade</span><Medidor valor={f.amizade ?? 20} rotulo={`Amizade com ${p.nome}`} tom="progresso" /></div>
              </div>
            )}
            <p className="svivo-nota">
              {fav > 0 ? `Deve ${fav === 1 ? 'um favor' : `${fav} favores`} a você. ` : fav < 0 ? `Você deve ${fav === -1 ? 'um favor' : `${-fav} favores`} a ${p.nome}. ` : ''}
              {f.cumpridas || f.quebradas ? `${f.cumpridas} combinados cumpridos, ${f.quebradas} quebrados. ` : ''}
              {f.interesse ? `Hoje, ${INTERESSE[f.interesse]}.` : ''}
            </p>
            <div className="grupo-acoes">
              {acoesComContato(vida, id).map(oque => <BotaoAcao key={oque} vida={vida} acao={crime({ area: 'contato', oque, pessoaId: id })} agir={agir} variante="discreto" ocultarImpossivel semAviso>{`${rotuloDaAcaoComContato(oque, f.papel, p.nome, p.genero)}${oque === 'fazer_favor' ? ` (uns ${dinheiroCurto(valorDeFavor(vida))})` : oque === 'acertar' ? ` (uns ${dinheiroCurto(valorDeFavor(vida) * -(f.favores ?? 0))})` : ''}`}</BotaoAcao>)}
              {f.quebradas > f.cumpridas && ativo && <BotaoAcao vida={vida} acao={{ tipo: 'submundo', oque: 'cumprir_combinado', pessoaId: id }} agir={agir} variante="discreto" ocultarImpossivel>{`Cumprir o combinado com ${p.nome}`}</BotaoAcao>}
            </div>
            {(f.historia?.length ?? 0) > 0 && <details className="svivo-detalhes"><summary>Entre vocês</summary><ol className="sub-diario">{f.historia!.slice().reverse().map((h, k) => <li key={k} className={h.tom ? `sub-diario--${h.tom}` : undefined}><span className="margem__ano">{anoDe(h.t)}</span> {h.texto}</li>)}</ol></details>}
          </li>
        );
      })}
    </ul>
  );
}

/* ================================================================ organizações */

export function Organizacoes({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const os = leituraDasOrganizacoes(vida);
  const reg = regiaoDaPessoa(vida);
  if (!os.length) return <p className="svivo-nota">Nenhuma organização conhecida por aqui.</p>;
  return (
    <>
      <p className="svivo-nota">{contrair(`Você mora em ${nomeDaRegiao(vida.moradia.municipioId, reg)}.`)} Aliado não é integrante: trabalha junto, sem ser de dentro.</p>
      <ul className="svivo-cartoes">
        {os.map(o => {
          const A = (oque: OqueOrg, alvo?: string) => crime({ area: 'org', oque, orgId: o.id, alvo });
          const dentro = o.vinculo === 'integrante' || o.vinculo === 'lideranca';
          return (
            <li key={o.id} className={`svivo-cartao svivo-cartao--org${dentro ? ' svivo-cartao--dentro' : ''}`}>
              <p className="svivo-cartao__titulo">{cap(o.nome)}</p>
              <p className="svivo-nota">{o.estilo} · {o.ramo.toLowerCase()}{o.daqui ? '' : ` · ${o.cidade}`} · <strong>{o.nomeVinculo}</strong>{o.estado !== 'ativa' ? ` · ${o.estado === 'extinta' ? 'deixou de existir' : 'enfraquecida'}` : ''}</p>
              {o.motivoDaSaida && <p className="svivo-nota">Por que saiu: {o.motivoDaSaida}.</p>}
              {o.avisado && <p className="svivo-nota svivo-nota--alerta" role="status">O comando já mandou recado: a paciência está no fim.</p>}
              <p className="svivo-nota">Jeito: <strong>{o.perfil}</strong> — {o.perfilFrase}.</p>
              {(dentro || o.conhecida) && o.esteAno.length > 0 && (
                <div className="svivo-bloco" role="group" aria-label={contrair(`Este ano em ${o.nome}`)}>
                  <p className="svivo-cartao__titulo">Este ano em {o.nome}</p>
                  <ul className="svivo-lista">{o.esteAno.map((t, k) => <li key={k}>{t}</li>)}</ul>
                </div>
              )}
              <dl className="svivo-contas">
                {o.posto && <div><dt>Seu posto</dt><dd>{o.posto}{o.proximoPosto && dentro && !o.propria ? ` (próximo: ${o.proximoPosto})` : ''}</dd></div>}
                {o.lider && <div><dt>Quem manda</dt><dd>{o.lider}</dd></div>}
                {o.parte ? <div><dt>A sua parte (um ano bom)</dt><dd>uns {dinheiroCurto(o.parte)}</dd></div> : null}
                <div><dt>Alcance</dt><dd>{o.alcance}{o.distancia === 'longe' ? ' · você está longe (vínculo à distância)' : o.distancia === 'fora' ? ' · fora do alcance (vínculo parado)' : ''}</dd></div>
                {o.secreto && <div><dt>O vínculo</dt><dd>secreto — as outras não sabem{o.suspeita >= 30 ? ' (e já desconfiam)' : ''}</dd></div>}
                {o.rachaDe && <div><dt>Origem</dt><dd>nasceu de um racha em {o.rachaDe}</dd></div>}
              </dl>
              {o.relacoes.length > 0 && (
                <ul className="svivo-relacoes" aria-label={contrair(`Como ${o.nome} está com as outras`)}>
                  {o.relacoes.map(r => <li key={r.id} className={`svivo-relacoes__item svivo-relacoes__item--${r.estado}`}>{cap(r.nome)}: <strong>{r.nomeEstado}</strong></li>)}
                </ul>
              )}
              {o.poderes.length > 0 && <p className="svivo-nota">O seu posto permite: {o.poderes.join('; ')}.</p>}
              <div className="svivo-tres">
                <div><span className="svivo-rotulo">Força</span><Medidor valor={o.forca} rotulo={`Força de ${o.nome}`} /></div>
                <div><span className="svivo-rotulo">União</span><Medidor valor={o.coesao} rotulo={`Coesão de ${o.nome}`} /></div>
                <div><span className="svivo-rotulo">Pressão da Justiça</span><Medidor valor={o.pressao} rotulo={`Pressão sobre ${o.nome}`} tom="risco" /></div>
                {o.conhecida && <div><span className="svivo-rotulo">Lealdade que leem em você</span><Medidor valor={o.lealdade} rotulo={`Lealdade com ${o.nome}`} tom="progresso" /></div>}
                {o.apoio !== undefined && <div><span className="svivo-rotulo">Apoio ao seu comando</span><Medidor valor={o.apoio} rotulo={`Apoio ao seu comando em ${o.nome}`} tom="progresso" /></div>}
              </div>
              {dentro && !o.propria && <p className="svivo-nota">{o.lealdade < 25 ? <strong>A lealdade está baixa: abaixo de 25, podem rebaixar você; abaixo de 12, você é posto para fora.</strong> : 'Abaixo de 25 de lealdade, podem rebaixar você; abaixo de 12, você é posto para fora.'} {o.pressao >= 50 ? 'Com a pressão alta, as operações vêm — e chegam a quem está perto do comando.' : ''}</p>}
              {o.apoio !== undefined && o.apoio < 48 && <p className="svivo-nota"><strong>O apoio ao seu comando está baixo:</strong> alguém ambicioso pode contestar. Sem apoio nenhum, o comando cai sozinho.</p>}
              {o.disputa && dentro && (
                <div className="svivo-bloco svivo-bloco--alerta" role="group" aria-label={contrair(`A disputa em ${o.nome}`)}>
                  <p className="svivo-cartao__titulo">A liderança está em disputa</p>
                  <p className="svivo-nota">{cap(o.disputa.motivo)}. Candidatos: {o.disputa.candidatos.map(c => c.nome).join(', ')}.{o.disputa.apoio ? ` Você apoia ${o.disputa.candidatos.find(c => c.id === o.disputa!.apoio)?.nome}.` : ''}</p>
                  <div className="grupo-acoes">
                    {o.disputa.candidatos.filter(c => c.id !== 'jogador').map(c => <BotaoAcao key={c.id} vida={vida} acao={A('apoiar', c.id)} agir={agir} variante="discreto" ocultarImpossivel>{`Apoiar ${c.nome}`}</BotaoAcao>)}
                    <BotaoAcao vida={vida} acao={A('disputar')} agir={agir} variante="secundario" ocultarImpossivel>Disputar o comando</BotaoAcao>
                    <BotaoAcao vida={vida} acao={A('neutro')} agir={agir} variante="discreto" ocultarImpossivel>Ficar de fora</BotaoAcao>
                  </div>
                </div>
              )}
              <div className="grupo-acoes">
                <BotaoAcao vida={vida} acao={A('conhecer')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Procurar saber quem são</BotaoAcao>
                <BotaoAcao vida={vida} acao={A('conversar')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Saber como andam as coisas</BotaoAcao>
                <BotaoAcao vida={vida} acao={A('tarefa')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Pedir trabalho</BotaoAcao>
                <BotaoAcao vida={vida} acao={A('filiar')} agir={agir} variante="secundario" ocultarImpossivel>Pedir para entrar</BotaoAcao>
                <BotaoAcao vida={vida} acao={A('filiar_secreto')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Entrar sem que as outras saibam</BotaoAcao>
                <BotaoAcao vida={vida} acao={A('reuniao')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Ir à reunião do grupo</BotaoAcao>
                <BotaoAcao vida={vida} acao={A('promocao')} agir={agir} variante="secundario" ocultarImpossivel>Pedir para subir</BotaoAcao>
                <BotaoAcao vida={vida} acao={A('sair')} agir={agir} variante="discreto" ocultarImpossivel>Pedir para sair</BotaoAcao>
              </div>
              {(o.nivel >= 3 || o.propria) && dentro && (
                <details className="svivo-detalhes" open={o.coesao < 45 || o.pressao >= 50}>
                  <summary>O comando{o.prioridade ? ` · prioridade: ${({ expandir: 'crescer', consolidar: 'arrumar a casa', discricao: 'sumir do radar', negocios: 'fazer dinheiro' } as const)[o.prioridade]}` : ''}</summary>
                  <div className="grupo-acoes">
                    <BotaoAcao vida={vida} acao={A('prioridade_expandir')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Prioridade: crescer</BotaoAcao>
                    <BotaoAcao vida={vida} acao={A('prioridade_consolidar')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Prioridade: arrumar a casa</BotaoAcao>
                    <BotaoAcao vida={vida} acao={A('prioridade_negocios')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Prioridade: fazer dinheiro</BotaoAcao>
                    <BotaoAcao vida={vida} acao={A('prioridade_discricao')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Prioridade: sumir do radar</BotaoAcao>
                    <BotaoAcao vida={vida} acao={A('mediar')} agir={agir} variante="secundario" ocultarImpossivel ocultarBloqueado>Resolver a briga interna</BotaoAcao>
                    <BotaoAcao vida={vida} acao={A('recolher')} agir={agir} variante="secundario" ocultarImpossivel ocultarBloqueado>Mandar recolher (a pressão está alta)</BotaoAcao>
                    <BotaoAcao vida={vida} acao={A('presenca', reg)} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>{contrair(`Fazer-se presente em ${nomeDaRegiao(vida.moradia.municipioId, reg)}`)}</BotaoAcao>
                    {o.relacoes.filter(r => ['rivalidade', 'conflito', 'ruptura'].includes(r.estado)).map(r => <BotaoAcao key={`t${r.id}`} vida={vida} acao={A('tregua', r.id)} agir={agir} variante="secundario" ocultarImpossivel ocultarBloqueado>{contrair(`Negociar uma trégua com ${r.nome}`)}</BotaoAcao>)}
                    {o.relacoes.filter(r => ['concorrencia', 'tregua'].includes(r.estado)).map(r => <BotaoAcao key={`c${r.id}`} vida={vida} acao={A('cooperar', r.id)} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>{contrair(`Propor um negócio a ${r.nome}`)}</BotaoAcao>)}
                    {os.filter(x => x.id !== o.id && x.daqui && x.estado !== 'extinta').map(x => o.aliadas.includes(x.nome)
                      ? <BotaoAcao key={x.id} vida={vida} acao={A('romper', x.id)} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>{contrair(`Romper com ${x.nome}`)}</BotaoAcao>
                      : <BotaoAcao key={x.id} vida={vida} acao={A('alianca', x.id)} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>{contrair(`Propor aliança a ${x.nome}`)}</BotaoAcao>)}
                  </div>
                  {o.proximosPoderes.length > 0 && <p className="svivo-nota">No próximo posto ({o.proximoPosto}): {o.proximosPoderes.join('; ')}.</p>}
                </details>
              )}
              {(o.nivel >= 3 || o.propria) && dentro && <Subordinados vida={vida} agir={agir} orgId={o.id} />}
              <details className="svivo-detalhes">
                <summary>A hierarquia, o território e a história</summary>
                <ol className="svivo-escada svivo-escada--org" aria-label={`A hierarquia de ${o.nome}`}>{o.hierarquia.map((h, k) => <li key={h} className={`svivo-escada__degrau${k === o.nivel ? ' svivo-escada__degrau--atual' : k < o.nivel ? ' svivo-escada__degrau--feito' : ''}`}>{cap(h)}</li>)}</ol>
                {o.quadro.length > 0 && <p className="svivo-nota">Gente com nome: {o.quadro.map(q => `${q.nome} (${q.posto})`).join(', ')}.</p>}
                <table className="svivo-territorio">
                  <caption className="sr-only">A presença de {o.nome} em cada região da cidade</caption>
                  <thead><tr><th scope="col">Região</th><th scope="col">Presença</th><th scope="col">Voz de quem mora lá</th></tr></thead>
                  <tbody>{o.territorio.map(t => <tr key={t.id}><th scope="row">{cap(t.nome)}{t.sua ? ' (você mora aqui)' : ''}</th><td><Medidor valor={t.influencia} rotulo={`Presença em ${t.nome}`} /></td><td><Medidor valor={t.comunidade} rotulo={`A voz dos moradores e do comércio em ${t.nome}`} tom="progresso" /></td></tr>)}</tbody>
                </table>
                <p className="svivo-nota">A voz de quem mora lá é a dos moradores e do comércio: quando sobe, cobram o poder público — e quem quer mandar perde espaço.</p>
                {o.lembra.length > 0 && <p className="svivo-nota">Lembram de você: {o.lembra.join('; ')}.</p>}
                {o.pesa.length > 0 && <p className="svivo-nota">Pesa contra você: {o.pesa.join('; ')}.</p>}
                {o.historia.length > 0 && <ol className="sub-diario">{o.historia.map((h, k) => <li key={k}><span className="margem__ano">{h.ano}</span> {h.texto}</li>)}</ol>}
              </details>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/* ================================================================ REWORK 12.35: quem responde a você */

function Subordinados({ vida, agir, orgId }: { vida: Vida; agir: (a: Acao) => boolean; orgId: string }) {
  const xs = leituraDosSubordinados(vida, orgId);
  if (!xs.length) return null;
  return (
    <details className="svivo-detalhes" open={xs.some(x => x.risco || x.preso)}>
      <summary>Quem responde a você ({xs.length})</summary>
      <p className="svivo-nota">Cada um tem lealdade, ambição e o que acha de você — e lembra do que você faz. Uma ação por pessoa a cada ano.</p>
      <ul className="svivo-cartoes">
        {xs.map(x => (
          <li key={x.id} className="svivo-cartao">
            <p className="svivo-cartao__titulo">{x.nome}</p>
            <p className="svivo-nota">{x.posto}{x.preso ? ' · preso agora' : ''} · ambição: {x.ambicao}{x.comVoce >= 25 ? ' · gosta de você' : x.comVoce <= -25 ? ' · guarda mágoa de você' : ''}{x.risco ? ` · ${x.risco}` : ''}</p>
            <Medidor valor={x.lealdade} rotulo={`Lealdade de ${x.nome}`} tom="progresso" />
            <div className="grupo-acoes">
              {(['promover', 'cobrar', 'proteger', 'afastar'] as OqueSubordinado[]).map(oque => <BotaoAcao key={oque} vida={vida} acao={crime({ area: 'subordinado', orgId, membroId: x.id, oque })} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>{ROTULO_DO_SUBORDINADO[oque]}</BotaoAcao>)}
            </div>
          </li>
        ))}
      </ul>
    </details>
  );
}

/* ================================================================ Justiça */

export function Justica({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const linha = linhaDaJustica(vida);
  const etapa = etapaAtual(vida);
  const j = vida.justica;
  const regras = regrasDoPais(vida);
  const J = (oque: OqueDefesa) => crime({ area: 'justica', oque });
  return (
    <>
      {linha ? (
        <ol className="svivo-etapas" aria-label="As etapas da Justiça">
          {linha.map(x => <li key={x.etapa} className={`svivo-etapas__etapa svivo-etapas__etapa--${x.estado}`} aria-current={x.estado === 'agora' ? 'step' : undefined}>{x.nome}</li>)}
        </ol>
      ) : <p className="svivo-nota">Nada em andamento na Justiça.</p>}
      {etapa && <p className="svivo-nota"><strong>{etapa.frase}</strong></p>}
      {etapa?.etapa === 'investigacao' && (
        <div className="grupo-acoes"><BotaoAcao vida={vida} acao={J('advogado_cedo')} agir={agir} variante="secundario" ocultarImpossivel>Pôr um advogado para acompanhar desde já</BotaoAcao></div>
      )}
      <FichaDoProcesso vida={vida} agir={agir}>
        <p className="svivo-rotulo">A estratégia</p>
        <div className="grupo-acoes">
          <BotaoAcao vida={vida} acao={J('estrategia_contestar')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Contestar as provas</BotaoAcao>
          <BotaoAcao vida={vida} acao={J('estrategia_atenuantes')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Mostrar o que atenua (trabalho, família, tempo)</BotaoAcao>
          <BotaoAcao vida={vida} acao={J('estrategia_delegar')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Deixar com o advogado</BotaoAcao>
        </div>
        <p className="svivo-rotulo">A audiência</p>
        <div className="grupo-acoes">
          <BotaoAcao vida={vida} acao={J('audiencia_preparar')} agir={agir} variante="secundario" ocultarImpossivel ocultarBloqueado>Preparar-se com a defesa</BotaoAcao>
          <BotaoAcao vida={vida} acao={J('audiencia_comparecer')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Comparecer</BotaoAcao>
          <BotaoAcao vida={vida} acao={J('audiencia_faltar')} agir={agir} variante="discreto" ocultarImpossivel ocultarBloqueado>Não ir</BotaoAcao>
        </div>
      </FichaDoProcesso>
      <div className="grupo-acoes">
        <BotaoAcao vida={vida} acao={J('recorrer')} agir={agir} variante="secundario" ocultarImpossivel ocultarBloqueado>Recorrer da condenação</BotaoAcao>
        <BotaoAcao vida={vida} acao={J('abandonar_pena')} agir={agir} variante="discreto" ocultarImpossivel>Deixar de cumprir a pena alternativa</BotaoAcao>
      </div>
      {j?.bloqueado && <p className="svivo-nota">Bloqueado pela Justiça neste processo: <strong>{dinheiroCurto(j.bloqueado.valor)}</strong> (volta na absolvição; paga o confisco na condenação).</p>}
      <PorForaDosAutos vida={vida} agir={agir} />
      {j?.alternativa && <p className="svivo-nota">A pena alternativa ocupa a manhã de sábado até {anoDe(j.alternativa.tFim)} (Minha semana).</p>}
      {/* VIDA 53: a pena e a fuga ficam na Visão geral (onde se cai); aqui, a lembrança de onde estão. */}
      {(j?.prisao || j?.foragido) && <p className="svivo-nota">{j?.prisao ? 'O dia a dia da pena' : 'O risco de ser encontrado e as saídas'} — na Visão geral do Submundo.</p>}
      <FichaDeAntecedentes vida={vida} agir={agir} />
      <p className="svivo-nota">As regras daqui: {regras.acordo ? 'há acordo com a acusação' : 'não há acordo com a acusação'}; {regras.fianca ? 'há fiança' : 'não há fiança'}; {regras.colaboracao ? 'a colaboração reduz a pena' : 'a colaboração não reduz a pena'}; a defesa gratuita é {regras.defensoria}. Dinheiro paga advogado, não compra absolvição.</p>
    </>
  );
}

/* ================================================================ REWORK 12.3 · C1/H4: por fora dos autos (ilegal) */

const NOME_CANAL: Record<CanalDeCorrupcao, (quem: string) => string> = {
  contato: q => `Mandar a proposta por ${q}`, org: q => `Pedir a ${q} que chegue a quem julga`, influencia: () => 'Usar o seu próprio peso (nome, cargo, dinheiro)'
};
function PorForaDosAutos({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const p = vida.justica?.processo;
  const historico = leituraDaCorrupcao(vida);
  if (!p && !historico.length) return null;
  const cs = p ? canais(vida) : [];
  return (
    <div className="svivo-bloco svivo-bloco--ilegal" role="group" aria-label="Por fora dos autos — ilegal">
      <p className="svivo-cartao__titulo">Por fora dos autos <span className="svivo-selo-ilegal">ilegal</span></p>
      {p && <p className="svivo-nota">Isto não é defesa: é tentar comprar quem julga (uns {dinheiroCurto(valorDaProposta(vida))}). Pode ser recusado, denunciado, ou aceito sem entregar nada — e pode vir à tona anos depois. Contratar advogado é outra coisa, e é legal.</p>}
      {p && (cs.length
        ? <div className="grupo-acoes">{cs.map(c => <BotaoAcao key={c.canal} vida={vida} acao={crime({ area: 'corrupcao', canal: c.canal })} agir={agir} variante="discreto" ocultarImpossivel>{contrair(NOME_CANAL[c.canal](c.quem))}</BotaoAcao>)}</div>
        : <p className="svivo-nota">Você não tem caminho até quem julga: falta um contato do meio de confiança, uma organização com gente no fórum, ou um nome com peso.</p>)}
      {historico.length > 0 && <ul className="svivo-lista-simples">{historico.map((x, k) => <li key={k}>{x}</li>)}</ul>}
    </div>
  );
}

/* ================================================================ REWORK 12.3 · B2: pedidos por fora (de quem não é do meio) */

export function PedidosPorFora({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const alvos = alvosPossiveis(vida).slice(0, 6);
  const [alvo, setAlvo] = useState<string>(alvos[0]?.id ?? '');
  if (idade(vida) < 18 || vida.justica?.prisao) return null;
  const quem = intermediario(vida);
  const feitos = vida.caminhos.contratante?.servicos ?? [];
  const golpe = vida.caminhos.contratante?.golpeDe;
  const alvoValido = alvos.some(a => a.id === alvo) ? alvo : alvos[0]?.id;
  return (
    <section className="divisao__secao svivo-pedidos" aria-labelledby="titulo-pedidos-por-fora">
      <h2 id="titulo-pedidos-por-fora" className="secao-fio">Pedidos por fora</h2>
      <p className="svivo-nota">Quem leva vida legal também pode, numa circunstância, pedir algo por fora — sem virar do meio. É crime, e pode vir à tona. Para quase todo conflito existe saída legal, dita ao lado de cada pedido.</p>
      {!quem ? <p className="svivo-nota">Não há a quem pedir: ninguém das suas relações (fora da família) vive na beira o bastante para conhecer quem faz isso. Isso muda com amizades, colegas, vizinhos — ou com um contato do meio.</p> : <p className="svivo-nota">Quem conhece alguém: <strong>{quem.nome}</strong>, {quemEoIntermediario(vida, quem)}.</p>}
      {golpe && vida.pessoas[golpe] && (
        <div className="svivo-bloco svivo-bloco--alerta" role="group" aria-label="O dinheiro que sumiu">
          <p className="svivo-nota">{vida.pessoas[golpe].nome} ficou com o dinheiro de um pedido seu.</p>
          <div className="grupo-acoes">
            <BotaoAcao vida={vida} acao={crime({ area: 'golpe', oque: 'cobrar' })} agir={agir} variante="secundario" ocultarImpossivel>{`Ir cobrar ${vida.pessoas[golpe].nome}`}</BotaoAcao>
            <BotaoAcao vida={vida} acao={crime({ area: 'golpe', oque: 'deixar' })} agir={agir} variante="discreto" ocultarImpossivel>Deixar quieto</BotaoAcao>
          </div>
        </div>
      )}
      {quem && (
        <>
          {alvos.length > 0 && (
            <label className="campo"><span className="campo__rotulo">Contra quem (para os pedidos contra alguém)</span>
              <select value={alvoValido} onChange={ev => setAlvo(ev.target.value)}>{alvos.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}</select>
            </label>
          )}
          <ul className="svivo-cartoes">
            {(Object.keys(SERVICOS) as TipoDeServico[]).map(t => {
              const s = SERVICOS[t];
              const c = condicoesDoServico(vida, t);
              return (
                <li key={t} className="svivo-cartao">
                  <p className="svivo-cartao__titulo">{s.nome} <span className="svivo-selo-ilegal">ilegal</span></p>
                  <dl className="svivo-contas">
                    <div><dt>Custa (adiantado)</dt><dd>{dinheiroCurto(c.preco)}</dd></div>
                    <div><dt>O dinheiro some</dt><dd>{pct(c.golpe)} das vezes</dd></div>
                    <div><dt>Não dá certo</dt><dd>{pct(c.falha)} das vezes</dd></div>
                    <div><dt>Vir à tona</dt><dd>{pct(c.risco)} no 1º ano, caindo depois</dd></div>
                  </dl>
                  <p className="svivo-nota">Se vier à tona, pesa: {c.peso}.{s.legal !== '—' ? ` Saída legal: ${s.legal}` : ''}</p>
                  <div className="grupo-acoes">
                    {s.contraAlguem
                      ? (alvoValido ? <BotaoAcao vida={vida} acao={crime({ area: 'servico', tipo: t, alvoId: alvoValido })} agir={agir} variante="discreto" ocultarImpossivel semAviso>{`Pedir, contra ${vida.pessoas[alvoValido].nome}`}</BotaoAcao> : <span className="svivo-nota">Só aparece quem está em conflito de verdade com você (uma briga aberta, uma ruptura, um rival).</span>)
                      : <BotaoAcao vida={vida} acao={crime({ area: 'servico', tipo: t })} agir={agir} variante="discreto" ocultarImpossivel semAviso>Pedir</BotaoAcao>}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
      {feitos.length > 0 && <ul className="svivo-lista-simples">{feitos.slice().reverse().map((x, k) => <li key={k}>{anoDe(x.t)} · {SERVICOS[x.tipo].nome}{x.alvoId && vida.pessoas[x.alvoId] ? ` (${vida.pessoas[x.alvoId].nome})` : ''} — {x.resultado === 'feito' ? 'feito' : x.resultado === 'falhou' ? 'deu errado' : 'o dinheiro sumiu'}{x.descoberto !== undefined ? `; veio à tona em ${anoDe(x.descoberto)}` : ''}</li>)}</ul>}
    </section>
  );
}

/* ================================================================ REWORK 12.3 · B4: o mercado por fora mora aqui (não em Compras) */

export function MercadoPorFora({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const ms = mercadosClandestinos(vida);
  if (!ms.length) return null;
  return (
    <section className="divisao__secao" aria-label="Mercados paralelos">
      <p className="svivo-nota">Comércio clandestino: peças sem papel, para quem não pergunta. Comprar sabendo é crime — e o que é roubado pode ser apreendido.</p>
      {ms.map(m => <MercadoParaleloDaCidade key={m} vida={vida} agir={agir} mercado={m} />)}
    </section>
  );
}

/* ================================================================ histórico */

export function Historico({ vida }: { vida: Vida }) {
  const e = vida.caminhos.envolvimento;
  const RUMO: Record<string, string> = { parar: 'parou', mudar: 'mudou de cidade', moita: 'ficou na moita', seguir: 'seguiu no ritmo', fundo: 'foi mais fundo', sair_aos_poucos: 'decidiu sair aos poucos' };
  const diario = (e?.diario ?? []).slice().reverse();
  const ficha59 = fichaVisivel57(vida).slice().reverse();
  const casos = (e?.casos ?? []).filter(c => c.escolha !== undefined).slice().reverse();
  const TIPO: Record<string, string> = { confronto: 'Guerra', operacao: 'Operação', perseguicao: 'Perseguição', contestacao: 'Comando contestado', traicao: 'Traição', suspeita: 'Boato', oportunidade: 'Oportunidade', conjuge: 'Em casa', raro: 'Inesperado', recomeco: 'Recomeço' };
  return (
    <>
      {casos.length > 0 && (
        <section className="svivo-bloco" aria-labelledby="titulo-svivo-casos">
          <h3 id="titulo-svivo-casos" className="svivo-bloco__titulo">O que você viveu</h3>
          <ol className="sub-diario">{casos.slice(0, 15).map(c => <li key={c.id} className={c.tom ? `sub-diario--${c.tom}` : undefined}><span className="margem__ano">{anoDe(c.t)}</span> <strong>{TIPO[c.tipo] ?? c.tipo}.</strong> {(c.resultado ?? []).slice(0, 2).join(' ')}</li>)}</ol>
        </section>
      )}
      {e?.rumo?.length ? (
        <section className="svivo-bloco" aria-labelledby="titulo-svivo-rumos">
          <h3 id="titulo-svivo-rumos" className="svivo-bloco__titulo">Os rumos escolhidos</h3>
          <ol className="sub-diario">{e.rumo.slice().reverse().map((x, k) => <li key={k}><span className="margem__ano">{anoDe(x.t)}</span> {cap(RUMO[x.escolha] ?? x.escolha)}{x.motivo && x.motivo !== 'na tela' ? ` (${x.motivo.replace(/_/g, ' ')})` : ''}.</li>)}</ol>
        </section>
      ) : null}
      {diario.length > 0 && (
        <section className="svivo-bloco" aria-labelledby="titulo-svivo-anotacoes">
          <h3 id="titulo-svivo-anotacoes" className="svivo-bloco__titulo">Anotações</h3>
          <ol className="sub-diario">{diario.map((d, k) => <li key={k} className={d.tom ? `sub-diario--${d.tom}` : undefined}><span className="margem__ano">{anoDe(d.t)}</span> {d.texto}</li>)}</ol>
        </section>
      )}
      {/* VIDA 59: o histórico lista o que consta na ficha (antes dizia "ainda não há história" para quem tinha condenação). */}
      {ficha59.length > 0 && (
        <section className="svivo-bloco" aria-labelledby="titulo-svivo-ficha" data-ficha59={ficha59.length}>
          <h3 id="titulo-svivo-ficha" className="svivo-bloco__titulo">O que consta na ficha</h3>
          <ol className="sub-diario">{ficha59.map((l, k) => <li key={k} className={l.pesa ? 'sub-diario--ruim' : undefined}><span className="margem__ano">{l.ano}</span> <strong>{cap(l.crime)}:</strong> {l.desfecho}{l.pena ? `, ${l.pena}` : ''}. {l.situacao}</li>)}</ol>
        </section>
      )}
      {!diario.length && !e?.rumo?.length && !casos.length && !ficha59.length && <p className="svivo-nota">Ainda não há história.</p>}
    </>
  );
}
