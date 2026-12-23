/**
 * VIDA 40.4 · A CENTRAL DO CRIME — uma tela só, no lugar das duas que estavam empilhadas (as carreiras da VIDA 40 por cima
 * do Submundo antigo, cada uma com a sua navegação, e a parte "Carreira" de antes ainda com as frentes genéricas: "Topar
 * um serviço pequeno"). Segue o desenho combinado (Claude Docs, "Reformulação do Crime"): as carreiras com nome, os
 * trabalhos com o quê, o onde e o quem, a equipe com nome, a organização, os perigos e a ficha — e mantém o que o
 * Submundo de antes já fazia e funciona (a visão geral com o rumo e o dinheiro, os contatos, os negócios por fora, os
 * mercados paralelos, os pedidos por fora, a Justiça, o histórico).
 *
 *   VOCÊ NO CRIME   Visão geral · Carreiras · Trabalhos (o grande trabalho é planejado em etapas)
 *   GENTE E PODER   Equipe · Contatos · Organização
 *   O NEGÓCIO       Negócios · Mercados · Pedidos por fora · Equipamentos
 *   PERIGO E LEI    Perigos e código · Justiça · Ficha
 *
 * A parte aberta fica na memória enquanto o jogo está aberto: agir, ir a outra divisão e voltar não devolve ao começo.
 * Nada aqui ensina coisa alguma: o jogo diz o quê e quem, nunca o como, e conta o depois.
 */
import { Seguir67 } from '../v67/Seguir67';
import { lazy, Suspense, useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { dinheiro as fmt } from '../../motor/texto';
import { BotaoAcao, type ItemDeSubnav } from '../comum';
import { NavDoSubmundo15 } from '../v15/submundo/NavDoSubmundo15';
import { DESENHOS } from '../jogo/Emblemas';
import {
  CODIGOS40, DIAS40, PARTILHAS40, carreirasDoLugar40, faltaNoCrime55, parceirosAtivos40, suaParte55, frentesAntigas40, limiteDaEquipe40, palavraDaCompetencia40, palavraDaLealdade40, palavraDaRep40,
  palavraDoCalor40, palavraDoMedo40, parceiros40, precoDeRecrutar40, precoDoAgrado40, temPorta40,
  type Codigo40, type Dia40, type OpCrime40, type Parceiro40, type Partilha40, type Plano40, type Proposta40
} from '../../motor/v40/crime/crime40';
import { ORGANIZACOES_DA_LUTA40, carreira40, type CarreiraId40 } from '../../motor/v40/crime/dados40';
import { estadoNoSubmundo, nomeDaCondicao, NOME_DO_ESTADO } from '../../motor/sistemas/carreiraCriminal';
import { leituraDasEncomendas } from '../../motor/sistemas/encomendas';
import { leituraDasOrganizacoes } from '../../motor/sistemas/faccoes';
import { etapaAtual } from '../../motor/sistemas/defesa';
import { mercadosClandestinos } from '../../motor/sistemas/paralelos';
import { APorta, Atividades, Contatos, Historico, Justica, Medidor, MercadoPorFora, Organizacoes, PedidosPorFora, VisaoGeral } from '../jogo/SubmundoVivo';
import { carimboDoCaminho, NegociosPorFora } from '../jogo/Submundo';
import { Equipamentos40 } from './Equipamentos40';
import { MODOS55 } from '../../motor/v55/crime/crime55';
import { montagem55 } from '../../motor/v40/crime/crime40';
import { Rua56 } from '../v56/Desenhos56';
/** VIDA 55: o bicho por dentro (as bancas, o resultado, a cúpula) ficou sem tela quando a central nova tomou o lugar da antiga. */
const Bicho53 = lazy(() => import('../v53/Fase7v53').then(m => ({ default: m.Bicho53 })));

type Parte = 'geral' | 'carreiras' | 'trabalhos' | 'equipe' | 'contatos' | 'organizacoes' | 'negocios' | 'mercados' | 'pedidos' | 'equipamentos' | 'perigos' | 'justica' | 'ficha';
const P = (op: OpCrime40): Acao => ({ tipo: 'personalizar', op });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const GRUPOS = [
  { rotulo: 'Você no crime', ids: ['geral', 'carreiras', 'trabalhos'] },
  { rotulo: 'Gente e poder', ids: ['equipe', 'contatos', 'organizacoes'] },
  { rotulo: 'O negócio', ids: ['negocios', 'mercados', 'pedidos', 'equipamentos'] },
  { rotulo: 'Perigo e lei', ids: ['perigos', 'justica', 'ficha'] }
];
const OQUE: Record<string, string> = {
  geral: 'a situação, o rumo, o dinheiro do ano, a família',
  carreiras: 'o degrau, o nome no meio, os caminhos que existem aqui',
  trabalhos: 'o que chegou este ano: o quê, onde, quem, quanto e o risco',
  equipe: 'os parceiros: o que fazem, se são bons, se são fiéis',
  contatos: 'quem é cada um, o que quer, deve e lembra',
  organizacoes: 'a relação, o posto, a disputa, o território',
  negocios: 'os negócios por fora e a organização própria',
  mercados: 'o que se compra e vende sem nota',
  pedidos: 'pedir a alguém do meio um serviço por fora',
  equipamentos: 'o que se consegue (e o que a lei deixa)',
  perigos: 'quem quer o seu mal, o que você deve, as suas regras',
  justica: 'a etapa, o processo, a defesa, a pena',
  ficha: 'tudo o que se fez — e que não some'
};

/** O desenho de cada carreira (traço único 24×24, a mesma linguagem dos emblemas das atividades). */
const DESENHO: Record<CarreiraId40, string> = {
  ladrao: 'M6 9h12l-1 11H7zM9 9V7a3 3 0 0 1 6 0v2M10 13h4',
  assaltante: 'M3 9c3-3 15-3 18 0v3c-3 3-15 3-18 0zM7.5 10.5h3M13.5 10.5h3M12 15v3',
  matador: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v3.5M12 13.5V17M7 12h3.5M13.5 12H17',
  traficante: DESENHOS.balanca,
  estelionatario: 'M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h3M15 3v3h3',
  ladrao_veiculos: DESENHOS.chave,
  contrabandista: DESENHOS.caminhao,
  agiota: DESENHOS.moeda,
  hacker: DESENHOS.codigo,
  lavador: 'M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 10v4M18 10v4',
  sequestrador: DESENHOS.grade,
  miliciano: DESENHOS.escudo,
  bicheiro: 'M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4zM10 6v12M13 10h3M13 14h3',
  cangaceiro: 'M2 15c4-1.5 16-1.5 20 0M6 15c0-4.5 2.5-8 6-8s6 3.5 6 8M9 11l3-4 3 4',
  contrabando_bebida: 'M10 3h4v4l2 3v11H8V10l2-3zM8 13h8M8 17h8',
  militante: DESENHOS.bandeira
};
function DesenhoDaCarreira({ id, tamanho = 30 }: { id: CarreiraId40; tamanho?: number }) {
  return <svg className="cc404-emblema" viewBox="0 0 24 24" width={tamanho} height={tamanho} aria-hidden="true"><path d={DESENHO[id]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

const palavraDoRisco = (r: number) => (r >= 0.5 ? 'muito arriscado' : r >= 0.35 ? 'arriscado' : r >= 0.22 ? 'algum risco' : 'pouco risco');
const tomDoRisco = (r: number) => (r >= 0.5 ? 'muito' : r >= 0.35 ? 'alto' : r >= 0.22 ? 'medio' : 'baixo');

/** A parte aberta da central (memória enquanto o jogo está aberto). */
let parteLembrada: Parte | undefined;

export function CentralDoCrime404({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const c = vida.crime40;
  const e = vida.caminhos.envolvimento;
  const j = vida.justica;
  const temCarreira = Object.keys(c?.carreiras ?? {}).length > 0;
  const [parte, setParteLocal] = useState<Parte>(parteLembrada ?? (temCarreira ? 'trabalhos' : 'carreiras'));
  const setParte = (p: Parte) => { parteLembrada = p; setParteLocal(p); };
  const porta = temPorta40(vida);
  const temHistoria = !!(e || j?.processo || j?.prisao || j?.foragido || j?.antecedentes.length || j?.alternativa || temCarreira || c?.ficha.length);
  if (idade(vida) < 14 && !temHistoria) return null;
  if (!porta && !temHistoria) return <div className="cc404"><APorta vida={vida} agir={agir} /><PedidosPorFora vida={vida} agir={agir} /><MercadoPorFora vida={vida} agir={agir} /></div>;

  const enc = e ? leituraDasEncomendas(vida) : undefined;
  const orgs = e ? leituraDasOrganizacoes(vida) : [];
  const etapa = etapaAtual(vida);
  const propostas = (c?.propostas ?? []).filter(p => c?.carreiras[p.carreira]).length;
  const contatos = Object.keys(e?.fichas ?? {}).filter(id => vida.pessoas[id]).length;
  const itens: ItemDeSubnav<Parte>[] = [
    { id: 'geral', rotulo: 'Visão geral' },
    { id: 'carreiras', rotulo: 'Carreiras', conta: frentesAntigas40(vida).length && !temCarreira ? 1 : 0 },
    { id: 'trabalhos', rotulo: 'Trabalhos', conta: propostas + (enc?.abertas.length ?? 0) },
    { id: 'equipe', rotulo: 'Equipe', conta: parceiros40(vida).filter(x => x.estado === 'preso').length },
    ...(e ? [{ id: 'contatos' as const, rotulo: 'Contatos', conta: 0, oque: `${contatos} ${contatos === 1 ? 'pessoa' : 'pessoas'}` }] : []),
    ...(e ? [{ id: 'organizacoes' as const, rotulo: 'Organização', conta: orgs.filter(o => o.disputa && (o.vinculo === 'integrante' || o.vinculo === 'lideranca')).length }] : []),
    ...(e ? [{ id: 'negocios' as const, rotulo: 'Negócios' }] : []),
    ...(mercadosClandestinos(vida).length ? [{ id: 'mercados' as const, rotulo: 'Mercados' }] : []),
    ...(idade(vida) >= 18 ? [{ id: 'pedidos' as const, rotulo: 'Pedidos por fora' }] : []),
    { id: 'equipamentos', rotulo: 'Equipamentos' },
    { id: 'perigos', rotulo: 'Perigos e código', conta: (c?.dividas.length ?? 0) },
    { id: 'justica', rotulo: 'Justiça', conta: etapa && etapa.etapa !== 'suspeita' && etapa.etapa !== 'cumprimento' ? 1 : 0 },
    { id: 'ficha', rotulo: 'Ficha' }
  ];
  const atual = itens.some(x => x.id === parte) ? parte : 'carreiras';
  return (
    <div className="cc404">
      <Capa vida={vida} ir={setParte} />
      <NavDoSubmundo15 itens={itens} atual={atual} aoMudar={setParte} grupos={GRUPOS} oque={OQUE} idBase="cc404" />
      <div role="tabpanel" id="cc404-painel" aria-labelledby={`cc404-aba-${atual}`} className={`cc404__painel cc404__painel--${atual}`} data-parte={atual}>
        {atual === 'geral' && <VisaoGeral vida={vida} agir={agir} />}
        {atual === 'carreiras' && <Carreiras vida={vida} agir={agir} ir={setParte} />}
        {atual === 'trabalhos' && <Trabalhos vida={vida} agir={agir} ir={setParte} />}
        {atual === 'equipe' && <Equipe vida={vida} agir={agir} />}
        {atual === 'contatos' && <Contatos vida={vida} agir={agir} />}
        {atual === 'organizacoes' && <Organizacoes vida={vida} agir={agir} />}
        {atual === 'negocios' && <NegociosPorFora vida={vida} agir={agir} ativo={!!e && e.parou === undefined && !j?.prisao} />}
        {atual === 'mercados' && <MercadoPorFora vida={vida} agir={agir} />}
        {atual === 'pedidos' && <PedidosPorFora vida={vida} agir={agir} />}
        {atual === 'equipamentos' && <Equipamentos40 vida={vida} agir={agir} noCrime titulo="O que se consegue (e o que a lei deixa)" />}
        {atual === 'perigos' && <Perigos vida={vida} agir={agir} ir={setParte} />}
        {atual === 'justica' && <Justica vida={vida} agir={agir} />}
        {atual === 'ficha' && <Ficha vida={vida} />}
      </div>
      <Seguir67 itens={GRUPOS.flatMap(g => g.ids).map(id => itens.find(x => x.id === id)).filter((x): x is (typeof itens)[number] => !!x)} atual={atual} aoMudar={setParte} />
    </div>
  );
}

/* ================================================================ a capa do dossiê */

function Capa({ vida, ir }: { vida: Vida; ir: (p: Parte) => void }) {
  const c = vida.crime40;
  const e = vida.caminhos.envolvimento;
  const est = estadoNoSubmundo(vida);
  const ativas = Object.values(c?.carreiras ?? {}).filter(Boolean);
  const melhor = [...ativas].sort((a, b) => b!.rep - a!.rep)[0];
  const atencao: { texto: string; parte: Parte }[] = [
    ...((c?.propostas ?? []).some(p => c?.carreiras[p.carreira] && p.grande) ? [{ texto: 'Um trabalho grande está na mesa', parte: 'trabalhos' as Parte }] : []),
    ...((c?.dividas ?? []).some(d => vida.t >= d.prazo - 2) ? [{ texto: 'Uma dívida do crime vence logo', parte: 'perigos' as Parte }] : []),
    ...(parceiros40(vida).some(x => x.estado === 'preso') ? [{ texto: 'Alguém da equipe está preso', parte: 'equipe' as Parte }] : []),
    ...(frentesAntigas40(vida).length && !ativas.length ? [{ texto: 'O que você faz no meio pode ganhar nome de carreira', parte: 'carreiras' as Parte }] : [])
  ];
  return (
    <header className="cc404-capa">
      <div className="cc404-capa__topo">
        <div>
          <p className="cc404-capa__selo">Dossiê</p>
          <h2 className="cc404-capa__titulo">{ativas.length ? ativas.map(x => carreira40(x!.id)!.nome).join(' · ') : NOME_DO_ESTADO[est.estado]}</h2>
          {melhor && <p className="cc404-capa__linha">{cap(carreira40(melhor.id)!.degraus[melhor.degrau])} · {palavraDaRep40(melhor.rep)}{melhor.org ? ` · ${melhor.org}` : ''}</p>}
        </div>
        <span className="dossie__carimbo cc404-capa__carimbo">{carimboDoCaminho(vida)}</span>
      </div>
      {est.condicoes.length > 0 && <ul className="svivo-chips" aria-label="O que se soma a isso">{est.condicoes.map(x => <li key={x} className={`svivo-chip svivo-chip--${x}`}>{nomeDaCondicao(vida, x)}</li>)}</ul>}
      <dl className="cc404-capa__medidores">
        <div><dt>Calor</dt><dd><Medidor valor={c?.calor ?? 0} rotulo="Calor: polícia e rivais de olho" tom="risco" /><span>{palavraDoCalor40(c?.calor ?? 0)}</span></dd></div>
        <div><dt>Cabeça</dt><dd><Medidor valor={c?.medo ?? 0} rotulo="Medo e paranoia" tom="risco" /><span>{palavraDoMedo40(c?.medo ?? 0)}</span></dd></div>
        {e && <div><dt>Exposição</dt><dd><Medidor valor={e.exposicao} rotulo="Exposição às autoridades" tom="risco" /><span>{e.investigado !== undefined ? 'há investigação' : e.exposicao < 25 ? 'pouca gente sabe' : e.exposicao < 55 ? 'gente demais sabe' : 'é questão de tempo'}</span></dd></div>}
        <div><dt>Nome no meio</dt><dd><Medidor valor={melhor?.rep ?? 0} rotulo="Nome no meio" tom="progresso" /><span>{palavraDaRep40(melhor?.rep ?? 0)}</span></dd></div>
      </dl>
      <Rua56 calor={c?.calor ?? 0} medo={c?.medo ?? 0} exposicao={e?.exposicao ?? 0} rep={melhor?.rep ?? 0} soltos={parceiros40(vida).filter(x => x.estado !== 'preso' && vida.pessoas[x.id]?.vivo !== false).length} presos={parceiros40(vida).filter(x => x.estado === 'preso').length} dividas={c?.dividas.length ?? 0} investigado={e?.investigado !== undefined} preso={!!vida.justica?.prisao} />
      {atencao.length > 0 && (
        <ul className="svivo-atencao cc404-capa__atencao" aria-label="Pede atenção">
          {atencao.map((x, k) => <li key={k}><button type="button" className="link" onClick={() => ir(x.parte)}>{x.texto} →</button></li>)}
        </ul>
      )}
    </header>
  );
}

/* ================================================================ carreiras */

function Carreiras({ vida, agir, ir }: { vida: Vida; agir: (a: Acao) => boolean; ir: (p: Parte) => void }) {
  const c = vida.crime40;
  const ativas = Object.values(c?.carreiras ?? {}).filter(Boolean);
  const possiveis = carreirasDoLugar40(vida).filter(k => !c?.carreiras[k.id]);
  const antigas = frentesAntigas40(vida);
  const porta = temPorta40(vida);
  const ano = anoDe(vida.t);
  return (
    <>
      {antigas.length > 0 && !ativas.length && (
        <section className="cc404-aviso" aria-labelledby="cc404-antigas">
          <h3 id="cc404-antigas" className="cc404-sub">O que você já faz tem nome</h3>
          <p className="nota">A prática e o nome que você tem no meio passam para a carreira: {antigas.map(f => `${carreira40(f.carreira)!.nome.toLowerCase()} (começando como ${carreira40(f.carreira)!.degraus[f.degrau]})`).join('; ')}.</p>
          <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'migrar' })} variante="secundario">Assumir as carreiras</BotaoAcao>
        </section>
      )}
      {ativas.length > 0 && (
        <ul className="cc404-carreiras">
          {ativas.map(ca => {
            const k = carreira40(ca!.id)!;
            const trabalhosDela = (c?.propostas ?? []).filter(p => p.carreira === ca!.id).length;
            return (
              <li key={ca!.id} className="cc404-carreira">
                <div className="cc404-carreira__cabeca">
                  <DesenhoDaCarreira id={ca!.id} tamanho={36} />
                  <div>
                    <h3 className="cc404-carreira__nome">{k.nome}</h3>
                    <p className="nota">desde {anoDe(ca!.desde)} · {ca!.trabalhos} {ca!.trabalhos === 1 ? 'trabalho' : 'trabalhos'}{ca!.org ? ` · ${ca!.org}` : ''}</p>
                  </div>
                </div>
                <ol className="cc404-degraus" aria-label={`Degraus de ${k.nome}`}>
                  {k.degraus.map((d, i) => <li key={d} aria-current={i === ca!.degrau ? 'step' : undefined} className={`cc404-degrau${i < ca!.degrau ? ' cc404-degrau--feito' : ''}${i === ca!.degrau ? ' cc404-degrau--atual' : ''}`}>{d}</li>)}
                </ol>
                <div className="cc404-carreira__linha"><span>Nome no meio</span><Medidor valor={ca!.rep} rotulo={`Nome em ${k.nome}`} tom="progresso" /><span>{palavraDaRep40(ca!.rep)}</span></div>
                {(() => { const f = faltaNoCrime55(vida, ca!); return f && <p className="nota" data-falta55><strong>Para ser {f.nome}:</strong> {f.falta}.</p>; })()}
                <p className="cc404-perigo"><strong>O que pode dar errado:</strong> {k.perigo}</p>
                {ca!.id === 'bicheiro' && <Suspense fallback={null}><Bicho53 vida={vida} agir={agir} /></Suspense>}
                <div className="grupo-acoes grupo-acoes--linha">
                  <button type="button" className="botao botao--secundario" onClick={() => ir('trabalhos')}>{trabalhosDela ? `Ver ${trabalhosDela === 1 ? 'o trabalho' : `os ${trabalhosDela} trabalhos`} do ano →` : 'Trabalhos do ano →'}</button>
                  <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'parar', carreira: ca!.id })} variante="discreto">{ca!.degrau >= 2 ? 'Parar (quem sai de cima sabe demais)' : 'Parar com isso'}</BotaoAcao>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {!porta && <p className="nota">Ninguém entra no crime sozinho: é preciso conhecer quem faz. Procurar já é um risco.</p>}
      {!porta && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'procurar' })} variante="secundario">Procurar alguém do meio</BotaoAcao>}
      {porta && possiveis.length > 0 && (
        <section aria-labelledby="cc404-possiveis">
          <h3 id="cc404-possiveis" className="cc404-sub">{ativas.length ? 'Esporte, arte e fé que existem aqui' : 'Os caminhos que existem aqui'}{ano < 1980 ? ', nesta época' : ''}</h3>
          <ul className="cc404-portas">
            {possiveis.map(k => {
              const minima = k.idade ?? (k.violenta ? 18 : 16);
              return (
                <li key={k.id} className="cc404-porta">
                  <div className="cc404-carreira__cabeca"><DesenhoDaCarreira id={k.id} /><strong>{k.nome}</strong></div>
                  <p className="nota">Começa como {k.degraus[0]}; o topo é {k.degraus[3]}.</p>
                  <ul className="cc404-etiquetas">
                    <li className={k.violenta ? 'cc404-etiqueta cc404-etiqueta--violento' : 'cc404-etiqueta'}>{k.violenta ? 'violento' : 'sem violência'}</li>
                    <li className="cc404-etiqueta">a partir dos {minima}</li>
                    {k.epoca && <li className="cc404-etiqueta cc404-etiqueta--epoca">{k.epoca.ate < 9999 ? `${k.epoca.de}–${k.epoca.ate}` : `desde ${k.epoca.de}`}</li>}
                  </ul>
                  <p className="cc404-perigo">{k.perigo}</p>
                  {k.id === 'militante'
                    ? <div className="grupo-acoes">{ORGANIZACOES_DA_LUTA40.slice(0, 3).map(o => <BotaoAcao key={o} vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'entrar', carreira: k.id, org: o })} variante="secundario">{`Entrar na ${o.split(' (')[0]}`}</BotaoAcao>)}</div>
                    : <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'entrar', carreira: k.id })} variante="secundario">Começar</BotaoAcao>}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}

/* ================================================================ trabalhos */

function Trabalhos({ vida, agir, ir }: { vida: Vida; agir: (a: Acao) => boolean; ir: (p: Parte) => void }) {
  const c = vida.crime40;
  const props = (c?.propostas ?? []).filter(p => c?.carreiras[p.carreira]);
  const temCarreira = Object.keys(c?.carreiras ?? {}).length > 0;
  const montagem = montagem55(vida);
  const e = vida.caminhos.envolvimento;
  return (
    <>
      <section aria-labelledby="cc404-trabalhos">
        <h3 id="cc404-trabalhos" className="cc404-sub">Os trabalhos do ano</h3>
        {!props.length && <p className="nota">{temCarreira ? 'Nenhum trabalho de pé agora. O meio chama de novo no ano que vem.' : 'Escolha uma carreira para os trabalhos aparecerem.'}</p>}
        {!temCarreira && <button type="button" className="link" onClick={() => ir('carreiras')}>Ver as carreiras →</button>}
        <ul className="cc404-fichas">{props.map(p => <FichaDoTrabalho key={p.id} vida={vida} agir={agir} p={p} />)}</ul>
      </section>
      {montagem && (
        <section aria-labelledby="cc404-montar" className="cc404-bloco" data-montar55>
          <h3 id="cc404-montar" className="cc404-sub">Montar um trabalho grande</h3>
          <p className="nota">No topo, quem chama é você: um por ano, {fmt(montagem.custo)} antes de render qualquer coisa. Repetir o mesmo trabalho aumenta o risco — a polícia também lembra.</p>
          <div className="grupo-acoes">{montagem.nomes.map(n => <BotaoAcao key={n} vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'montar', carreira: montagem.carreira, nome: n })} variante="secundario">{cap(n)}</BotaoAcao>)}</div>
        </section>
      )}
      {e && e.parou === undefined && (
        <section aria-labelledby="cc404-pedidos" className="cc404-bloco">
          <h3 id="cc404-pedidos" className="cc404-sub">Pedidos de gente do meio</h3>
          <p className="nota">Além da carreira, os contatos e as organizações pedem coisas: aceitar, negociar ou recusar muda o que pensam de você.</p>
          <Atividades vida={vida} agir={agir} />
        </section>
      )}
    </>
  );
}

function FichaDoTrabalho({ vida, agir, p }: { vida: Vida; agir: (a: Acao) => boolean; p: Proposta40 }) {
  const k = carreira40(p.carreira)!;
  const [planejando, setPlanejando] = useState(false);
  const [plano, setPlano] = useState<Plano40>('cuidadoso');
  const [confronto, setConfronto] = useState(false);
  const [equipe, setEquipe] = useState(true);
  return (
    <li className={`cc404-ficha${p.grande ? ' cc404-ficha--grande' : ''}`}>
      <div className="cc404-ficha__cabeca">
        <span className="cc404-ficha__carreira"><DesenhoDaCarreira id={p.carreira} tamanho={20} /> {k.nome}</span>
        {p.grande && <span className="cc404-ficha__selo">trabalho grande</span>}
        {p.real && <span className="cc404-ficha__selo cc404-ficha__selo--real">aconteceu de verdade</span>}
        <span className={`cc404-risco cc404-risco--${tomDoRisco(p.risco)}`}>{palavraDoRisco(p.risco)}</span>
      </div>
      <h4 className="cc404-ficha__nome">{cap(p.nome)}</h4>
      <dl className="cc404-ficha__dados">
        {p.onde && <div><dt>Onde</dt><dd>{p.onde}</dd></div>}
        {p.alvo && <div><dt>Alvo</dt><dd>{p.alvo.nome}{p.alvo.quem ? `, ${p.alvo.quem}` : ''}</dd></div>}
        {p.contratante && <div><dt>Quem encomenda</dt><dd>{p.contratante.nome} — {p.contratante.motivo}</dd></div>}
        <div><dt>O trabalho rende</dt><dd>{p.paga ? `${fmt(p.paga)} no total` : 'não é por dinheiro'}</dd></div>
        {p.violencia >= 2 && <div><dt>Violência</dt><dd>{p.violencia >= 3 ? 'é o trabalho' : 'pode haver'}</dd></div>}
        {p.detalhe && <div><dt>O que se sabe</dt><dd>{p.detalhe}</dd></div>}
      </dl>
      {p.grande
        ? (planejando ? <PlanoEmEtapas vida={vida} agir={agir} p={p} /> : (
          <div className="grupo-acoes grupo-acoes--linha">
            <button type="button" className="botao botao--secundario" onClick={() => setPlanejando(true)}>Planejar em etapas</button>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'recusar', proposta: p.id })} variante="discreto">Recusar (no meio, é lembrado)</BotaoAcao>
          </div>
        ))
        : (
          <>
            <div className="cc404-escolhas" role="group" aria-label="Como topar">
              <label className="cc404-opcao"><input type="radio" name={`plano-${p.id}`} checked={plano === 'cuidadoso'} onChange={() => setPlano('cuidadoso')} /> {MODOS55[p.carreira]?.cuidadoso ?? 'Com cuidado'} <span className="nota">menos calor, paga um pouco menos</span></label>
              <label className="cc404-opcao"><input type="radio" name={`plano-${p.id}`} checked={plano === 'rapido'} onChange={() => setPlano('rapido')} /> {MODOS55[p.carreira]?.rapido ?? 'Rápido'} <span className="nota">paga mais, deixa mais rastro</span></label>
              {k.violenta && <label className="cc404-opcao"><input type="checkbox" checked={confronto} onChange={x => setConfronto(x.target.checked)} /> Aceitar o confronto, se vier</label>}
              <label className="cc404-opcao"><input type="checkbox" checked={equipe} onChange={x => setEquipe(x.target.checked)} /> {MODOS55[p.carreira]?.equipe ?? 'Levar a equipe'} <span className="nota">divide o dinheiro</span></label>
            </div>
            {p.paga > 0 && <p className="nota" data-sua-parte55 aria-live="polite">Se der certo, a sua parte: <strong>{fmt(suaParte55(p, plano, equipe ? Math.min(parceirosAtivos40(vida).length, limiteDaEquipe40(vida)) : 0))}</strong>.</p>}
            <div className="grupo-acoes grupo-acoes--linha">
              <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'trabalho', proposta: p.id, plano, confronto, equipe })} variante="secundario">Fazer</BotaoAcao>
              {!p.investigada && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'investigar', proposta: p.id })} variante="discreto">Levantar informação antes</BotaoAcao>}
              <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'recusar', proposta: p.id })} variante="discreto">Recusar</BotaoAcao>
            </div>
          </>
        )}
    </li>
  );
}

const ETAPAS = ['Informação', 'Equipe', 'Plano', 'O dia', 'Partilha'] as const;

/** O grande trabalho em etapas: a informação, a equipe (com nome), o plano, o dia e a partilha — com o efeito dito antes. */
function PlanoEmEtapas({ vida, agir, p }: { vida: Vida; agir: (a: Acao) => boolean; p: Proposta40 }) {
  const k = carreira40(p.carreira)!;
  const ativos = parceiros40(vida).filter(x => x.estado === 'ativo');
  const [etapa, setEtapa] = useState(0);
  const [ids, setIds] = useState<string[]>(ativos.slice(0, limiteDaEquipe40(vida)).map(x => x.id));
  const [plano, setPlano] = useState<Plano40>('cuidadoso');
  const [confronto, setConfronto] = useState(false);
  const [dia, setDia] = useState<Dia40>('madrugada');
  const [partilha, setPartilha] = useState<Partilha40>('igual');
  const limite = limiteDaEquipe40(vida);
  const marcar = (id: string) => setIds(xs => (xs.includes(id) ? xs.filter(x => x !== id) : xs.length < limite ? [...xs, id] : xs));
  const ultima = ids.length ? 4 : 3;
  return (
    <div className="cc404-plano">
      <ol className="cc404-plano__passos" aria-label="Etapas do plano">
        {ETAPAS.slice(0, ultima + 1).map((n, i) => <li key={n}><button type="button" className={`cc404-passo${i === etapa ? ' cc404-passo--atual' : i < etapa ? ' cc404-passo--feito' : ''}`} aria-current={i === etapa ? 'step' : undefined} onClick={() => setEtapa(i)}>{i + 1}. {n}</button></li>)}
      </ol>
      <div className="cc404-plano__corpo">
        {etapa === 0 && (
          <>
            <p className="nota">{p.investigada ? `O que se levantou: ${p.detalhe}` : 'Saber a rotina do lugar e de quem está lá diminui o risco. Custa dinheiro — e alguém fica sabendo que você perguntou.'}</p>
            {!p.investigada && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'investigar', proposta: p.id })} variante="discreto">Levantar informação</BotaoAcao>}
          </>
        )}
        {etapa === 1 && (
          <>
            <p className="nota">Quem vai com você (até {limite}). Competência aumenta a chance; quem não é fiel pode falar se for preso — ou sumir com o dinheiro.</p>
            {ativos.length ? (
              <ul className="cc404-escolha-equipe">
                {ativos.map(x => (
                  <li key={x.id}><label className="cc404-opcao"><input type="checkbox" checked={ids.includes(x.id)} onChange={() => marcar(x.id)} disabled={!ids.includes(x.id) && ids.length >= limite} /> <strong>{vida.pessoas[x.id]?.nome}</strong> <span className="nota">{x.oficio} · {palavraDaCompetencia40(x.competencia)} · {palavraDaLealdade40(x.lealdade)}</span></label></li>
                ))}
              </ul>
            ) : <p className="nota">Sem equipe: vai sozinho (o dinheiro é todo seu; o risco também). A equipe se monta na aba Equipe.</p>}
          </>
        )}
        {etapa === 2 && (
          <div className="cc404-escolhas" role="group" aria-label="O plano">
            <label className="cc404-opcao"><input type="radio" name={`gplano-${p.id}`} checked={plano === 'cuidadoso'} onChange={() => setPlano('cuidadoso')} /> {MODOS55[p.carreira]?.cuidadoso ?? 'Com cuidado'} <span className="nota">mais chance, menos calor; paga um pouco menos</span></label>
            <label className="cc404-opcao"><input type="radio" name={`gplano-${p.id}`} checked={plano === 'rapido'} onChange={() => setPlano('rapido')} /> {MODOS55[p.carreira]?.rapido ?? 'Rápido'} <span className="nota">paga tudo, deixa rastro</span></label>
            {k.violenta && <label className="cc404-opcao"><input type="checkbox" checked={confronto} onChange={x => setConfronto(x.target.checked)} /> Aceitar o confronto, se vier <span className="nota">se der errado, pode ser pior</span></label>}
          </div>
        )}
        {etapa === 3 && (
          <div className="cc404-escolhas" role="group" aria-label="O dia">
            {(Object.keys(DIAS40) as Dia40[]).map(d => <label key={d} className="cc404-opcao"><input type="radio" name={`dia-${p.id}`} checked={dia === d} onChange={() => setDia(d)} /> {DIAS40[d].nome} <span className="nota">{DIAS40[d].sobre}</span></label>)}
          </div>
        )}
        {etapa === 4 && ids.length > 0 && (
          <div className="cc404-escolhas" role="group" aria-label="A partilha">
            {(Object.keys(PARTILHAS40) as Partilha40[]).map(x => <label key={x} className="cc404-opcao"><input type="radio" name={`partilha-${p.id}`} checked={partilha === x} onChange={() => setPartilha(x)} /> {PARTILHAS40[x].nome} <span className="nota">{PARTILHAS40[x].sobre}</span></label>)}
          </div>
        )}
      </div>
      <p className="cc404-plano__resumo">{p.investigada ? 'Com informação' : 'Sem informação'} · {ids.length ? `${ids.length} na equipe` : 'sozinho'} · {plano === 'cuidadoso' ? 'com cuidado' : 'rápido'}{confronto ? ', aceitando confronto' : ''} · {DIAS40[dia].nome.toLowerCase()}{ids.length ? ` · ${PARTILHAS40[partilha].nome.toLowerCase()}` : ''}</p>
      {p.paga > 0 && <p className="nota" data-sua-parte55 aria-live="polite">Se der certo, a sua parte: <strong>{fmt(suaParte55(p, plano, ids.length, dia, partilha))}</strong> de {fmt(p.paga)}.</p>}
      <div className="grupo-acoes grupo-acoes--linha">
        {etapa > 0 && <button type="button" className="botao botao--discreto" onClick={() => setEtapa(etapa - 1)}>← Voltar</button>}
        {etapa < ultima && <button type="button" className="botao botao--secundario" onClick={() => setEtapa(etapa + 1)}>Próxima etapa →</button>}
        {etapa === ultima && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'trabalho', proposta: p.id, plano, confronto, equipe: ids.length > 0, equipeIds: ids, dia, partilha })} variante="principal">Executar o plano</BotaoAcao>}
      </div>
    </div>
  );
}

/* ================================================================ equipe */

const ESTADO_DO_PARCEIRO: Record<Parceiro40['estado'], string> = { ativo: 'na equipe', preso: 'preso', morto: 'morreu', traiu: 'traiu', afastado: 'afastado' };

function Equipe({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const c = vida.crime40;
  const todos = parceiros40(vida);
  const ativos = todos.filter(x => x.estado === 'ativo' || x.estado === 'preso');
  const passado = todos.filter(x => x.estado !== 'ativo' && x.estado !== 'preso');
  const carreiras = Object.values(c?.carreiras ?? {}).filter(Boolean);
  return (
    <>
      <section aria-labelledby="cc404-equipe">
        <h3 id="cc404-equipe" className="cc404-sub">A equipe</h3>
        <p className="nota">No seu degrau, dá para confiar em até {limiteDaEquipe40(vida)} {limiteDaEquipe40(vida) === 1 ? 'pessoa' : 'pessoas'}. A lealdade esfria sem agrado; quem está preso sem visita começa a pensar em falar.</p>
        {c?.vazamento55 && <p className="cc404-perigo" role="status"><strong>Tem um X9 perto de você.</strong> Desde {anoDe(c.vazamento55.desde)} a polícia sabe antes: {c.vazamento55.sinais} {c.vazamento55.sinais === 1 ? 'vez' : 'vezes'} até aqui. Dá para pôr uma pessoa contra a parede por ano. Se não for ela, a equipe inteira confia menos em você; se você deixar passar, o que ela sabe vira processo.</p>}
        {!ativos.length && <p className="vazio">Ninguém na equipe ainda.</p>}
        <ul className="cc404-parceiros">
          {ativos.map(x => {
            const pe = vida.pessoas[x.id];
            return (
              <li key={x.id} className={`cc404-parceiro cc404-parceiro--${x.estado}`}>
                <div className="cc404-parceiro__cabeca">
                  <span className="cc404-parceiro__inicial" aria-hidden="true">{pe?.nome.charAt(0)}</span>
                  <div><strong>{pe?.nome}</strong><p className="nota">{x.oficio} · desde {anoDe(x.desde)} · {x.trabalhos} {x.trabalhos === 1 ? 'trabalho' : 'trabalhos'} juntos</p></div>
                  <span className={`cc404-etiqueta cc404-etiqueta--${x.estado}`}>{ESTADO_DO_PARCEIRO[x.estado]}</span>
                </div>
                <div className="cc404-carreira__linha"><span>Competência</span><Medidor valor={x.competencia} rotulo={`Competência de ${pe?.nome}`} tom="progresso" /><span>{palavraDaCompetencia40(x.competencia)}</span></div>
                <div className="cc404-carreira__linha"><span>Lealdade</span><Medidor valor={x.lealdade} rotulo={`Lealdade de ${pe?.nome}`} tom="progresso" /><span>{palavraDaLealdade40(x.lealdade)}</span></div>
                <div className="grupo-acoes grupo-acoes--linha">
                  {x.estado === 'ativo' && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'agradar', parceiro: x.id })} variante="discreto" ocultarImpossivel>{`Dar um agrado (${fmt(precoDoAgrado40(vida))})`}</BotaoAcao>}
                  {x.estado === 'ativo' && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'afastar', parceiro: x.id })} variante="discreto">Afastar da equipe</BotaoAcao>}
                  {x.estado === 'ativo' && c?.vazamento55 && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'x9', parceiro: x.id })} variante="discreto">Pôr contra a parede</BotaoAcao>}
                  {x.estado === 'preso' && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'visitar', parceiro: x.id })} variante="secundario">Visitar na cadeia</BotaoAcao>}
                </div>
              </li>
            );
          })}
        </ul>
        {carreiras.length > 0 && (
          <div className="grupo-acoes grupo-acoes--linha">
            {carreiras.map(ca => <BotaoAcao key={ca!.id} vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'recrutar', carreira: ca!.id })} variante="secundario">{`Chamar alguém de ${carreira40(ca!.id)!.nome.toLowerCase()} (${fmt(precoDeRecrutar40(vida))})`}</BotaoAcao>)}
          </div>
        )}
      </section>
      {passado.length > 0 && (
        <section aria-labelledby="cc404-passado" className="cc404-bloco">
          <h3 id="cc404-passado" className="cc404-sub">Quem já esteve com você</h3>
          <ul className="cc404-lista">{passado.map(x => <li key={x.id}><strong>{vida.pessoas[x.id]?.nome}</strong> ({x.oficio}): {ESTADO_DO_PARCEIRO[x.estado]}{x.quando ? ` em ${anoDe(x.quando)}` : ''}.</li>)}</ul>
        </section>
      )}
    </>
  );
}

/* ================================================================ perigos e código */

function Perigos({ vida, agir, ir }: { vida: Vida; agir: (a: Acao) => boolean; ir: (p: Parte) => void }) {
  const c = vida.crime40;
  const e = vida.caminhos.envolvimento;
  return (
    <>
      <section aria-labelledby="cc404-inimigos">
        <h3 id="cc404-inimigos" className="cc404-sub">Quem quer o seu mal</h3>
        {!c?.inimigos.length ? <p className="nota">Ninguém, que você saiba.</p> : (
          <ul className="cc404-lista">{c.inimigos.map(x => <li key={x.pessoaId}><strong>{vida.pessoas[x.pessoaId]?.nome ?? 'Alguém'}</strong> desde {anoDe(x.desde)}: {x.motivo}. <span className="nota">{x.raiva >= 70 ? 'Não esqueceu.' : x.raiva >= 40 ? 'Ainda guarda.' : 'Esfriando.'}</span></li>)}</ul>
        )}
      </section>
      <section aria-labelledby="cc404-dividas" className="cc404-bloco">
        <h3 id="cc404-dividas" className="cc404-sub">O que você deve</h3>
        {!c?.dividas.length ? <p className="nota">Nada.</p> : (
          <ul className="cc404-lista">{c.dividas.map((d, k) => <li key={k}><strong>{fmt(d.valor)}</strong> a {d.credor} ({d.motivo}) · vence em {anoDe(d.prazo)}{d.cobrada ? ' · já cobrada' : ''} <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'pagar', divida: k })} variante="secundario">Pagar</BotaoAcao></li>)}</ul>
        )}
      </section>
      {e && (
        <section aria-labelledby="cc404-policia" className="cc404-bloco">
          <h3 id="cc404-policia" className="cc404-sub">A polícia</h3>
          <p className="nota">{e.investigado !== undefined ? 'Há uma investigação aberta sobre você.' : e.exposicao >= 55 ? 'Gente demais sabe do que você faz: a investigação é questão de tempo.' : 'Nenhuma investigação que você saiba.'} <button type="button" className="link" onClick={() => ir('justica')}>Ver a Justiça →</button></p>
        </section>
      )}
      {c && (
        <section aria-labelledby="cc404-codigo" className="cc404-bloco">
          <h3 id="cc404-codigo" className="cc404-sub">As suas regras</h3>
          <p className="nota">Regras que você impõe a si. Quebrar a própria regra pesa na cabeça e no nome.</p>
          <ul className="cc404-regras">
            {(Object.keys(CODIGOS40) as Codigo40[]).map(r => {
              const tem = c.codigo.includes(r);
              return <li key={r}><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'codigo', regra: r, ativo: !tem })} variante={tem ? 'secundario' : 'discreto'}>{tem ? `✓ ${CODIGOS40[r]}` : CODIGOS40[r]}</BotaoAcao></li>;
            })}
          </ul>
        </section>
      )}
    </>
  );
}

/* ================================================================ a ficha */

function Ficha({ vida }: { vida: Vida }) {
  const c = vida.crime40;
  const linhas = [...(c?.ficha ?? [])].reverse().slice(0, 40);
  return (
    <>
      <section aria-labelledby="cc404-ficha">
        <h3 id="cc404-ficha" className="cc404-sub">A ficha</h3>
        {(c?.historia ?? []).map((h, k) => <p key={`h${k}`} className="cc404-historia"><strong>{anoDe(h.t)} · {h.titulo}.</strong> {h.desfecho} <em>{h.real}</em></p>)}
        {linhas.length ? (
          <ol className="cc404-linha-do-tempo">
            {linhas.map((f, k) => <li key={k} className={f.grave ? 'cc404-linha-do-tempo--grave' : undefined}><span className="cc404-data">{anoDe(f.t)}</span><span>{f.carreira ? <span className="cc404-ficha__carreira"><DesenhoDaCarreira id={f.carreira} tamanho={16} /></span> : null} {f.texto}</span></li>)}
          </ol>
        ) : <p className="nota">{vida.justica?.antecedentes.length ? 'Nada feito por dentro do meio.' : 'Nada ainda.'}</p>}
        {/* VIDA 57: quem tem condenação não lê "nada" aqui: a ficha da Justiça mora ao lado. */}
        {!!vida.justica?.antecedentes.length && <p className="nota" data-ficha57-aponta>A sua ficha na Justiça ({vida.justica.antecedentes.length === 1 ? 'uma condenação' : `${vida.justica.antecedentes.length} condenações`}), a condicional, o que ela fecha e a reabilitação estão em <strong>Justiça</strong>, aqui no Submundo.</p>}
      </section>
      <section className="cc404-bloco" aria-label="O histórico do meio">
        <Historico vida={vida} />
      </section>
    </>
  );
}
