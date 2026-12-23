/**
 * Os lugares da cidade: imobiliária, concessionária, usados, motos e
 * bicicletas, oficina, banco, abrigo. Cada um mostra primeiro o que faz
 * sentido para esta vida (com o motivo) e deixa ver o resto. Comprar algo
 * importante é um pequeno percurso: escolher, entender a condição, ver como
 * fica o orçamento, confirmar — sem oito telas.
 */

import { MobiliaDaOferta14 } from '../../v14/moveis/Moveis14';
import { mobiliaDaOferta14 } from '../../../motor/v14/moveis/moveis14';
import { NOME_DA_MOBILIA } from '../../../motor/dados14/moveis/catalogo';
import { PedidoDeCompra, PedidoDeVeiculo } from '../Alcance';
import { dependeDosResponsaveis } from '../../../motor/sistemas/pedidosDaCrianca';
import { CLINICAS, PROCEDIMENTOS, emRecuperacao, precoDoProcedimento, revisavel, riscoDe, type Clinica } from '../../../motor/sistemas/estetica';
import { municipio } from '../../../motor/dados/lugares';
import { atividadesQueAjuda, coisasDaLoja, efeitoEmPalavras, precoDaCoisa, temCoisa, temLojaNaCidade } from '../../../motor/sistemas/coisas';
import { NOME_LOJA, type Coisa, type LojaDeCoisas } from '../../../motor/dados/coisas';
import { modeloRotina } from '../../../motor/sistemas/rotinas';
import { daMoedaLocal, emMoedaLocal, moedaDoPais, simboloDaMoeda } from '../../../motor/mundo/moeda';
import { textoLocal } from '../../../motor/mundo/locais';
import { habilitacaoDaVida } from '../../../motor/sistemas/autoescola';
import { useId, useState } from 'react';
const LojaDePesados66 = sobDemanda(() => import('../../v66/Pesados66').then(m => m.LojaDePesados66));
import type { Produto, Vida } from '../../../motor/tipos';
import { condicoesImovel, condicoesVeiculo, condicoesEmprestimo, disponibilidade, type Acao } from '../../../motor/acoes';
import { idade, idadePessoa, vinculosVivos } from '../../../motor/nucleo';
import { podeTentar } from '../../../motor/plausibilidade';
import { formaDaVersao, modeloMoradia, modeloVeiculo, nomeDaVersao, versaoVeiculo, NOME_CATEGORIA, NOME_FORMA, PALAVRA_FAIXA, type CategoriaVeiculo, type FaixaVeiculo } from '../../../motor/dados/bens';
import { leituraDaHabilitacao, temHabilitacao } from '../../../motor/sistemas/habilitacoes';
import { compararVeiculos, fichaDoVeiculo, filtrarVeiculos, LIMITE_DE_COMPARACAO, marcasDaVitrine, type FichaDeVeiculo, type OrdemDeVeiculos } from '../../../motor/sistemas/vitrineDeVeiculos36';
import { economiaLocal } from '../../../motor/dados/lugares';
import { PRODUTOS, PALAVRA_RISCO, produto } from '../../../motor/dados/investimentos';
import { animaisParaVoce, imoveisParaVoce, investimentosParaVoce, veiculosParaVoce } from '../../../motor/sistemas/relevancia';
import { aplicacao } from '../../../motor/sistemas/investimentos';
import { rendaPropriaMensal, seguranca, orcamento } from '../../../motor/sistemas/dinheiro';
import { rendaComFretes58 } from '../../../motor/sistemas/posse58';
import { amigoParaDividir, custoDeEntrada } from '../../../motor/sistemas/moradia';
import { moraComFamiliaDeOrigem } from '../../../motor/sistemas/domicilio';
import { estadoDoVeiculo, custoRevisao, nomeComCor, vecFeminino } from '../../../motor/sistemas/veiculos';
import type { AnimalDoAbrigo, OfertaImovel, OfertaVeiculo } from '../../../motor/sistemas/mercado';
import { BotaoAcao, Escolha, Folha } from '../../comum';
import { sobDemanda } from '../../util/sobDemanda';
/** 12.4.1: a loja por dentro (com a figura que veste a peça), sob demanda. */
export const LojaDaVida = sobDemanda(() => import('./Lojas').then(m => m.LojaDaVida));
import { estabelecimento } from '../../../motor/dados/lojas';
import { Retrato } from '../../avatar/Retrato';
import { Figura } from '../../avatar/Figura';
import { corpoDaFigura } from '../../../motor/sistemas/silhueta';
import { DesenhoVeiculo, MiniaturaDaCasa } from './Desenhos';
import { DesenhoObjeto } from './Objetos';
import { chaveDaFachada, corConcordada, corDoVeiculo, fachadaDe, variantesDaCoisa } from '../../../motor/dados/pertences';
import { animal, palavraDoBicho } from '../../../motor/dados/animais';
import { CATEGORIAS_DA_LOJA, catalogoDeVeiculos, ofertasDePets, type OfertaDePet } from '../../../motor/sistemas/mercado';
import { BALCOES, ESTILOS, ITENS_ESTILO, type CategoriaItem } from '../../../motor/dados/estilo';
import { itemDeEstiloAVenda } from '../../../motor/eras/base/moda';
import { precoDoItem, temItem } from '../../../motor/sistemas/estilo';

const capitalizar = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
import { LOJAS_DE_COLECAO, type LojaDeColecao } from '../../../motor/dados/colecionaveis';
import { LojaDeColecaoDaCidade, type PartePatrimonio } from '../Patrimonio';
import { LojaDeExoticos, MercadoParaleloDaCidade } from './LugaresDoLuxo';
import { MERCADOS_PARALELOS, type MercadoParalelo } from '../../../motor/sistemas/paralelos';
import { custosAntesDeComprarImovel, custosAntesDeComprarVeiculo } from '../../leituraPatrimonio';
import { dinheiroCheio, dinheiroCurto, formaDoModelo } from '../../leituraMaterial';

export type QualLugar = `loja:${string}` | 'pesados' | 'alugar' | 'comprar' | 'concessionaria' | 'usados' | 'motos' | 'nautica' | 'aeroclube' | 'colecionador' | 'oficina' | 'banco' | 'abrigo' | 'pets' | 'estilo' | 'clinica' | LojaDeCoisas | LojaDeColecao | 'exoticos' | MercadoParalelo;
/** As lojas das coisas da vida (`dados/coisas`). */
export const LOJAS_DE_COISAS: LojaDeCoisas[] = ['eletronicos', 'casa', 'instrumentos', 'esportes', 'livraria'];

interface Props { vida: Vida; agir: (a: Acao) => boolean; qual: QualLugar; aoFechar: () => void; trocar: (l: QualLugar) => void; /** REWORK 12.2: o atalho depois de uma compra que vira patrimônio. */ verNoPatrimonio?: (p: PartePatrimonio) => void }

const TITULO: Record<Exclude<QualLugar, `loja:${string}`>, string> = {
  pesados: 'Caminhões e ônibus', alugar: 'Imobiliária', comprar: 'Imobiliária', concessionaria: 'Concessionária', usados: 'Carros usados', motos: 'Motos e bicicletas', nautica: 'Loja náutica', aeroclube: 'Aeroclube e hangar', oficina: 'Oficina', banco: 'Banco', abrigo: 'Abrigo de animais', pets: 'Loja e criadouro de animais', estilo: 'Ótica, roupas e acessórios', clinica: 'Clínica de cirurgia plástica',
  colecionador: 'Garagem de colecionador', exoticos: 'Animais exóticos',
  ...Object.fromEntries(Object.entries(MERCADOS_PARALELOS).map(([k, x]) => [k, x.nome])) as Record<MercadoParalelo, string>,
  ...NOME_LOJA,
  ...Object.fromEntries(Object.entries(LOJAS_DE_COLECAO).map(([k, x]) => [k, x.nome])) as Record<LojaDeColecao, string>
};

/** 12.4.1: as lojas da vida (`dados/lojas`) têm o nome delas. */
const tituloDe = (q: QualLugar): string => (q.startsWith('loja:') ? estabelecimento(q.slice(5))?.nome ?? 'Loja' : TITULO[q as Exclude<QualLugar, `loja:${string}`>]);

export function Lugar({ vida, agir, qual, aoFechar, trocar, verNoPatrimonio }: Props) {
  // Depois de uma ação que muda a vida (comprou, alugou), a folha fecha.
  const agirEFechar = (a: Acao) => { const ok = agir(a); if (ok) aoFechar(); return ok; };
  // REWORK 12.2 · PAT-12.2-01: o que se compra e vira patrimônio diz onde ficou (e leva até lá).
  const [comprou, setComprou] = useState<PartePatrimonio | null>(null);
  const agirEVer = (parte: PartePatrimonio) => (a: Acao) => { const ok = agir(a); if (ok && (a.tipo === 'comprar_item' || a.tipo === 'colecao_comprar' || a.tipo === 'paralelo')) setComprou(parte); return ok; };
  return (
    <Folha titulo={tituloDe(qual)} rotulo={tituloDe(qual)} aoFechar={aoFechar} largura="larga">
      <div className="lugar-folha">
        {(qual === 'alugar' || qual === 'comprar') && (
          <>
            <Escolha rotulo="Alugar ou comprar" valor={qual} aoMudar={x => trocar(x)} opcoes={[{ id: 'alugar', rotulo: 'Alugar' }, { id: 'comprar', rotulo: 'Comprar' }]} />
            <Imobiliaria vida={vida} agir={agirEFechar} modo={qual === 'alugar' ? 'aluguel' : 'venda'} />
          </>
        )}
        {(qual === 'concessionaria' || qual === 'usados' || qual === 'motos' || qual === 'nautica' || qual === 'aeroclube' || qual === 'colecionador') && <Veiculos vida={vida} agir={agirEFechar} lugar={qual} />}
        {qual === 'pesados' && <LojaDePesados66 vida={vida} agir={agir} comHabilitacao />}
        {comprou && verNoPatrimonio && <p className="lugar-comprou" role="status">Comprado — já está no seu patrimônio. <button type="button" className="link" onClick={() => verNoPatrimonio(comprou)}>Ver no patrimônio →</button></p>}
        {qual in LOJAS_DE_COLECAO && <LojaDeColecaoDaCidade vida={vida} agir={agirEVer('colecao')} loja={qual as LojaDeColecao} />}
        {qual === 'exoticos' && <LojaDeExoticos vida={vida} agir={agirEFechar} />}
        {qual in MERCADOS_PARALELOS && <MercadoParaleloDaCidade vida={vida} agir={agirEVer('colecao')} mercado={qual as MercadoParalelo} />}
        {qual === 'oficina' && <Oficina vida={vida} agir={agir} />}
        {qual === 'banco' && <Banco vida={vida} agir={agir} />}
        {qual === 'abrigo' && <Abrigo vida={vida} agir={agirEFechar} />}
        {qual === 'pets' && <LojaDeAnimais vida={vida} agir={agirEFechar} />}
        {qual === 'estilo' && <LojaDeEstilo vida={vida} agir={agirEVer('objetos')} />}
        {qual === 'clinica' && <ClinicaEstetica vida={vida} agir={agirEFechar} />}
        {(LOJAS_DE_COISAS as string[]).includes(qual) && <LojaDeCoisasDaVida vida={vida} agir={agir} loja={qual as LojaDeCoisas} />}
        {qual.startsWith('loja:') && <LojaDaVida vida={vida} agir={agirEVer('objetos')} lojaId={qual.slice(5)} />}
      </div>
    </Folha>
  );
}

/* ------------------------------------------------------ Clínica de estética */

const RISCO_DA_CIRURGIA = (x: number) => (x < 0.025 ? 'baixo' : x < 0.05 ? 'moderado' : 'alto');

/**
 * FIX pós-playtest humano: a clínica. A clínica (preço, mão, risco) → o procedimento (o que muda, a recuperação) →
 * a prévia de como deve ficar (o mesmo retrato, com a mudança) → a decisão. O resultado não é garantido — e a genética
 * não muda (`sistemas/estetica`).
 */
function ClinicaEstetica({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [clinica, setClinica] = useState<Clinica>('boa');
  // VIDA 17: o catálogo por área (o rosto, o corpo, os funcionais e reparadores); o que não cabe agora aparece com o porquê.
  const [area, setArea] = useState<'rosto' | 'corpo' | 'funcional'>('rosto');
  const c = CLINICAS[clinica];
  const eu = vida.eu;
  const i = idade(vida);
  const daArea = PROCEDIMENTOS.filter(p => (p.area ?? 'rosto') === area);
  const lista = daArea.filter(p => i >= p.idadeMin && (!p.cabe(vida) || revisavel(vida, p.id)));
  const foraAgora = daArea.filter(p => !lista.includes(p)).map(p => ({ p, porque: i < p.idadeMin ? `a partir dos ${p.idadeMin} anos` : p.cabe(vida) ?? '' }));
  const rec = emRecuperacao(vida);
  return (
    <div className="loja-estilo clinica">
      <p className="nota">Mexer no rosto muda o retrato — não a genética: filho herda o que você tinha ao nascer. O resultado depende da clínica, do corpo e da sorte; nenhum preço garante.</p>
      {rec && <p className="nota nota--atencao">Ainda em recuperação da {rec}.</p>}
      <Escolha rotulo="Clínica" valor={clinica} aoMudar={setClinica} opcoes={(Object.keys(CLINICAS) as Clinica[]).map(k => ({ id: k, rotulo: CLINICAS[k].nome }))} />
      <p className="nota">{c.sobre}</p>
      <div className="clinica17__areas" role="tablist" aria-label="Área">
        {(['rosto', 'corpo', 'funcional'] as const).map(x => <button key={x} type="button" role="tab" aria-selected={area === x} className={`clinica17__area${area === x ? ' clinica17__area--ativa' : ''}`} onClick={() => setArea(x)}>{x === 'rosto' ? 'Rosto' : x === 'corpo' ? 'Corpo' : 'Funcionais e reparadores'}</button>)}
      </div>
      {!lista.length && <p className="nota">Nada aqui faz sentido para você agora.</p>}
      <ul className="ofertas">
        {lista.map(p => {
          const rev = revisavel(vida, p.id);
          const alvos = rev ? [] : p.alvos?.(vida) ?? [{ id: '', rotulo: 'Fazer' }];
          const depois = (alvo?: string) => { const x = structuredClone(vida); p.aplicar(x, alvo); return x.eu.visual; };
          // VIDA 17: no corpo, a prévia é a figura inteira — e a da bariátrica mostra como deve estar em um ano e meio.
          const corpoDepois = () => { const x = structuredClone(vida); p.aplicar(x); if (p.id === 'bariatrica') x.t += 18; return { visual: x.eu.visual, corpo: corpoDaFigura(x) }; };
          const cd = p.area === 'corpo' ? corpoDepois() : undefined;
          return (
            <li key={p.id} className="oferta oferta--estilo clinica__item">
              <span className="clinica__previa" aria-hidden>
                {cd ? <>
                  <Figura visual={eu.visual} genero={eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} corpo={corpoDaFigura(vida)} pecas={(eu.estilo?.itens ?? []).filter(x => x.usando)} largura={52} semFundo />
                  <span className="clinica__seta">{p.id === 'bariatrica' ? '→ 18 meses →' : '→'}</span>
                  <Figura visual={cd.visual} genero={eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} corpo={cd.corpo} pecas={(eu.estilo?.itens ?? []).filter(x => x.usando)} largura={52} semFundo />
                </> : <>
                  <Retrato visual={eu.visual} genero={eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} tamanho={56} />
                  <span className="clinica__seta">→</span>
                  <Retrato visual={depois(alvos[0]?.id || undefined)} genero={eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} tamanho={56} />
                </>}
              </span>
              <span className="oferta__texto">
                <strong>{p.nome} · {dinheiroCurto(precoDoProcedimento(vida, p.id, clinica, rev))}</strong>
                <span>{capitalizar(p.oque)}. {p.recuperacao ? `Recuperação: ${p.recuperacao === 1 ? 'um mês' : `${p.recuperacao} meses`}.` : 'Sem recuperação.'}{p.restricao ? ` Sem esforço físico por ${p.restricao === 1 ? 'um mês' : `${p.restricao} meses`}.` : ''} Risco {RISCO_DA_CIRURGIA(riscoDe(vida, p.id, clinica))}.</span>
                {rev && <span className="nota">O último resultado ficou abaixo do esperado: a revisão sai pela metade.</span>}
              </span>
              <span className="grupo-acoes grupo-acoes--linha">
                {rev ? <BotaoAcao vida={vida} acao={{ tipo: 'estetica', id: p.id, clinica, revisao: true }} agir={agir} variante="secundario">Revisar</BotaoAcao>
                  : alvos.map(a => <BotaoAcao key={a.id || 'fazer'} vida={vida} acao={{ tipo: 'estetica', id: p.id, clinica, ...(a.id ? { alvo: a.id } : {}) }} agir={agir} variante="secundario">{a.rotulo}</BotaoAcao>)}
              </span>
            </li>
          );
        })}
      </ul>
      {foraAgora.length > 0 && (
        <details className="clinica17__fora">
          <summary>Não cabe agora ({foraAgora.length})</summary>
          <ul>{foraAgora.map(x => <li key={x.p.id}><strong>{x.p.nome}</strong> — {x.porque.charAt(0).toLowerCase() + x.porque.slice(1)}</li>)}</ul>
        </details>
      )}
      <p className="nota clinica17__aviso">É uma simulação do jogo: os procedimentos, riscos e resultados daqui não são orientação médica.</p>
    </div>
  );
}

/* ------------------------------------------------------ Ótica e acessórios */

/**
 * O que se usa no corpo: óculos, chapéus, roupas, acessórios. Comprado fica
 * seu (e dá para usar ou guardar, em Você · Aparência e estilo). Nada aqui
 * dá fama: um relógio caro num anônimo é só um relógio caro.
 */
/**
 * Uma loja das coisas da vida: o que vende, por quanto aqui, o que cada coisa MUDA (a atividade que rende
 * mais, o peso que tira da casa, o descanso) — e, quando não cabe, o porquê. Sem loja na cidade, pela internet.
 */
function LojaDeCoisasDaVida({ vida, agir, loja }: { vida: Vida; agir: (a: Acao) => boolean; loja: LojaDeCoisas }) {
  const naCidade = temLojaNaCidade(vida, loja);
  // REWORK 7.5: a vitrine começa pelo que rende no que você PRATICA (o motor sabe: `coisas.ajuda` × as suas rotinas).
  const minhas = new Set(vida.rotinas.map(r => r.id));
  const paraMim = (c: Coisa) => atividadesQueAjuda(c).filter(id => minhas.has(id));
  const itens = [...coisasDaLoja(loja)].sort((a, b) => (paraMim(b).length ? 1 : 0) - (paraMim(a).length ? 1 : 0));
  return (
    <div className="loja-estilo">
      <p className="nota">{naCidade ? 'O que se compra aqui fica com você: rende, cansa, quebra um dia — e dá para vender usado.' : `Em ${municipio(vida.moradia.municipioId).nome} não há essa loja: compra-se pela internet, com frete.`}</p>
      <ComparaCoisas vida={vida} itens={itens} minhas={minhas} />
      <ul className="ofertas">
        {itens.map(c => {
          const atividades = atividadesQueAjuda(c).map(id => modeloRotina(id)?.nome).filter(Boolean) as string[];
          const rendeEmMim = paraMim(c).map(id => ({ nome: modeloRotina(id)?.nome ?? id, quanto: Math.round((c.ajuda?.[id] ?? 0) * 100) }));
          return (
            <li key={c.id} className="oferta oferta--estilo oferta--objeto">
              {/* REWORK 4: o objeto como ele é (a silhueta e as cores que a loja tem); o que vier é seu, na cor que vier. */}
              <span className="oferta__objeto"><DesenhoObjeto coisaId={c.id} cor={variantesDaCoisa(c.id)[0].cor} tamanho={64} rotulo={c.nome} /><span className="oferta__cores">{variantesDaCoisa(c.id).slice(0, 5).map(x => <span key={x.cor} title={x.nome} style={{ background: x.cor }} />)}</span></span>
              <span className="oferta__texto">
                <strong>{c.nome.charAt(0).toUpperCase() + c.nome.slice(1)} · {dinheiroCurto(precoDaCoisa(vida, c.id))}</strong>
                <span>{c.descricao}</span>
                <span className="nota">{[atividades.length ? `Rende mais: ${atividades.slice(0, 3).join(', ').toLowerCase()}.` : '', efeitoEmPalavras(vida, { ...c, ajuda: undefined }), `Dura uns ${c.vida} anos.`].filter(Boolean).join(' ')}</span>
                {rendeEmMim.length > 0 && <span className="oferta__para-voce">Para o que você pratica: {rendeEmMim.map(x => `${x.nome.toLowerCase()} rende +${x.quanto}%`).join('; ')}.</span>}
              </span>
              {temCoisa(vida, c.id) ? <span className="loja-estilo__seu"><span className="nota">É seu.</span></span>
                : (
                  <span className="oferta__comprar">
                    {/* REWORK 10.6 · INF-02: quem depende dos adultos e não alcança o preço pede — com este produto, aqui mesmo.
                        REWORK 11 · QA (D5): o pedido já diz o preço e o cofrinho; o "Comprar" apagado ao lado repetia a conta. */}
                    {dependeDosResponsaveis(vida) && !podeTentar(disponibilidade(vida, { tipo: 'comprar_coisa', coisaId: c.id }))
                      ? <PedidoDeCompra vida={vida} coisaId={c.id} agir={agir} />
                      : <BotaoAcao vida={vida} acao={{ tipo: 'comprar_coisa', coisaId: c.id }} agir={agir} variante="secundario" ocultarImpossivel>Comprar</BotaoAcao>}
                  </span>
                )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * REWORK 7.5 — as diferenças entre as opções, lado a lado: o preço daqui, quanto dura, onde rende (a sua prática em
 * destaque), se tira peso da semana, se é descanso — e o que já é seu. Os números são os do catálogo (`dados/coisas`).
 */
function ComparaCoisas({ vida, itens, minhas }: { vida: Vida; itens: readonly Coisa[]; minhas: Set<string> }) {
  if (itens.length < 2) return null;
  return (
    <details className="comparar">
      <summary>Comparar as opções ({itens.length})</summary>
      <div className="comparar__rolagem" data-rola-x>
        <table className="comparar__tabela">
          <thead><tr><th scope="col">O quê</th><th scope="col">Preço aqui</th><th scope="col">Dura</th><th scope="col">Rende em</th><th scope="col">Na vida</th></tr></thead>
          <tbody>
            {itens.map(c => (
              <tr key={c.id} className={temCoisa(vida, c.id) ? 'comparar__seu' : undefined}>
                <th scope="row">{c.nome.charAt(0).toUpperCase() + c.nome.slice(1)}{temCoisa(vida, c.id) ? ' · seu' : ''}</th>
                <td>{dinheiroCurto(precoDaCoisa(vida, c.id))}</td>
                <td>{c.vida} anos</td>
                <td>{atividadesQueAjuda(c).map(id => <span key={id} className={minhas.has(id) ? 'comparar__minha' : undefined}>{(modeloRotina(id)?.nome ?? id).toLowerCase()} +{Math.round((c.ajuda?.[id] ?? 0) * 100)}%</span>).reduce<React.ReactNode[]>((a, x, k) => (k ? [...a, ', ', x] : [x]), []) }{!atividadesQueAjuda(c).length && '—'}</td>
                <td>{[c.alivio ? 'tira peso da semana' : '', c.lazer ? 'descanso' : '', c.daCasa ? 'é da casa' : ''].filter(Boolean).join(' · ') || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function LojaDeEstilo({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  // Três balcões (não uma prateleira só): a ótica, as roupas e chapéus, a relojoaria e a joalheria.
  const [balcao, setBalcao] = useState<(typeof BALCOES)[number]['id']>('otica');
  const TITULO_CAT: Record<CategoriaItem, string> = { oculos: 'Óculos', chapeu: 'Na cabeça', roupa: 'Roupas', acessorio: 'Relógios e joias' };
  // REWORK 12.4: as roupas por estilo (o balcão tem dezenas de peças: o estilo filtra; "todos" mostra o básico de cada parte).
  const [estilo, setEstilo] = useState('');
  const grupos: { cat: CategoriaItem; titulo: string }[] = BALCOES.find(b => b.id === balcao)!.categorias.map(cat => ({ cat, titulo: TITULO_CAT[cat] }));
  const doEstilo = (x: (typeof ITENS_ESTILO)[number]) => !estilo || (x.estilos ?? []).includes(estilo);
  return (
    <div className="loja-estilo">
      <p className="nota">Mudar o corte, a cor ou a barba não custa nada: fica em Eu · Aparência e estilo. Aqui é o que se compra — e fica com você: dá para usar, guardar e trocar depois.</p>
      <Escolha rotulo="Balcão" valor={balcao} aoMudar={setBalcao} opcoes={BALCOES.map(b => ({ id: b.id, rotulo: b.nome }))} />
      {balcao === 'roupas' && (
        <label className="campo"><span className="campo__rotulo">Estilo</span>
          <select value={estilo} onChange={e => setEstilo(e.target.value)}><option value="">Todos</option>{ESTILOS.map(e => <option key={e.id} value={e.id}>{e.nome} — {e.nota}</option>)}</select></label>
      )}
      {grupos.map(g => (
        <section key={g.cat} className="loja-estilo__grupo" aria-label={g.titulo}>
          <h3 className="subtitulo">{g.titulo}</h3>
          <ul className="ofertas">
            {ITENS_ESTILO.filter(x => x.categoria === g.cat && doEstilo(x) && (itemDeEstiloAVenda(vida, x.id) || temItem(vida, x.id))).map(x => {
              const tem = temItem(vida, x.id);
              return (
                <li key={x.id} className="oferta oferta--estilo">
                  <span className="oferta__texto">
                    <strong>{x.nome}{x.luxo ? <span className="etiqueta-luxo">luxo</span> : null}</strong>
                    <span>{x.descricao}</span>
                  </span>
                  <span className="oferta__preco">{dinheiroCurto(precoDoItem(vida, x.id))}</span>
                  {tem ? (() => { const meu = vida.eu.estilo?.itens.find(y => y.itemId === x.id); return <span className="loja-estilo__seu"><span className="nota">É seu{meu?.usando ? ' · em uso' : ' · guardado'}.</span><BotaoAcao vida={vida} acao={{ tipo: 'usar_item', itemId: x.id, ...(meu ? { id: meu.id } : {}), usar: !meu?.usando }} agir={agir} variante="discreto">{meu?.usando ? 'Guardar' : 'Usar'}</BotaoAcao></span>; })() : <BotaoAcao vida={vida} acao={{ tipo: 'comprar_item', itemId: x.id }} agir={agir} variante="secundario">Comprar</BotaoAcao>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------ Imobiliária */

function Imobiliaria({ vida, agir, modo }: { vida: Vida; agir: (a: Acao) => boolean; modo: 'aluguel' | 'venda' }) {
  const { para, resto } = imoveisParaVoce(vida, modo);
  const [aberta, setAberta] = useState<string | null>(null);
  const [verTudo, setVerTudo] = useState(false);
  const escolhida = [...para.map(x => x.item), ...resto].find(o => o.id === aberta);
  if (escolhida) return <DetalheImovel vida={vida} agir={agir} o={escolhida} voltar={() => setAberta(null)} />;
  // VIDA 58: a renda de quem vive de frete conta (a média do ano na estrada).
  const { renda, dosFretes } = rendaComFretes58(vida, rendaPropriaMensal(vida));
  return (
    <>
      <p className="nota">{modo === 'aluguel' ? renda > 0 ? `Com a sua renda (${dinheiroCurto(renda)} por mês${dosFretes ? `, contando ${dinheiroCurto(dosFretes)} dos fretes` : ''}), um aluguel confortável fica até uns ${dinheiroCurto(renda * 0.3)}.` : 'Você está sem renda no mês: o aluguel sairia do que há guardado.' : 'Comprar prende dinheiro e traz manutenção; forma patrimônio. Alugar deixa mudar com facilidade. Nenhum dos dois é vitória.'}</p>
      {para.length > 0 ? (
        <>
          <h3 className="subtitulo">Para você, agora</h3>
          <ul className="ofertas">{para.map(x => <li key={x.item.id}><CartaoImovel o={x.item} motivo={x.motivo} abrir={() => setAberta(x.item.id)} vida={vida} /></li>)}</ul>
        </>
      ) : <p className="nota" data-sem-oferta59>{modo === 'venda' ? faltaParaComprar(vida, resto) : resto.some(o => renda > 0 && o.aluguel <= renda * 0.35) ? 'O preço cabe, mas nenhuma oferta de agora serve à casa (o número de quartos, os animais). Veja as que há na cidade, abaixo.' : 'Nada que caiba no orçamento agora.'}</p>}
      {resto.length > 0 && <h3 className="subtitulo">{para.length ? 'Outras ofertas' : modo === 'aluguel' ? 'Para alugar na cidade' : 'À venda na cidade'}, da mais barata à mais cara</h3>}
      <ul className="ofertas ofertas--resto">{[...resto].sort((a, b) => (modo === 'aluguel' ? a.aluguel - b.aluguel : a.preco - b.preco)).slice(0, verTudo ? resto.length : 6).map(o => <li key={o.id}><CartaoImovel o={o} abrir={() => setAberta(o.id)} vida={vida} /></li>)}</ul>
      {resto.length > 6 && <button type="button" className="botao botao--discreto" aria-expanded={verTudo} onClick={() => setVerTudo(x => !x)}>{verTudo ? 'Mostrar menos' : `Ver todas as ${resto.length}`}</button>}
    </>
  );
}

/** Quando nada cabe: quanto a compra mais barata pede agora. */
function faltaParaComprar(vida: Vida, ofertas: OfertaImovel[]): string {
  const barata = [...ofertas].sort((a, b) => a.preco - b.preco)[0];
  if (!barata) return 'Nada à venda agora.';
  const c = condicoesImovel(vida, barata.preco, true);
  const precisa = c.entradaMinima + c.custos;
  const vista = condicoesImovel(vida, barata.preco, false);
  // O motivo real (renda, idade, nome sujo), e as duas formas de pagar — nunca só uma delas.
  return `Nada cabe ainda. A mais barata (${dinheiroCurto(barata.preco)}): à vista, ${dinheiroCurto(vista.total)} com escritura; financiada, uns ${dinheiroCurto(precisa)} de entrada e escritura e uma parcela de ${dinheiroCurto(c.parcela)} por mês.${c.veredito.motivo ? ` ${c.veredito.motivo}` : ''}`;
}

function CartaoImovel({ o, motivo, abrir, vida }: { o: OfertaImovel; motivo?: string; abrir: () => void; vida: Vida }) {
  const m = modeloMoradia(o.modeloId);
  const renda = rendaComFretes58(vida, rendaPropriaMensal(vida)).renda;
  const valor = o.modo === 'aluguel' ? o.aluguel : o.preco;
  return (
    <button type="button" className="oferta oferta--casa" onClick={abrir}>
      <span className="oferta__casa"><MiniaturaDaCasa forma={formaDoModelo(o.modeloId)} fachada={fachadaDe(chaveDaFachada(vida.moradia.municipioId, o.modeloId, o.bairro, vida.t), formaDoModelo(o.modeloId))} largura={128} />{o.estado !== 'bom' && <span className="oferta__casa-selo">{o.estado === 'reforma' ? 'obra' : 'novo'}</span>}</span>
      <span className="oferta__texto">
        <strong>{m.nome.charAt(0).toUpperCase() + m.nome.slice(1)} {o.bairro}</strong>
        <span>{o.detalhe} · {m.quartos} {m.quartos === 1 ? 'quarto' : 'quartos'}{o.aceitaPet ? ' · aceita animais' : ''} · {NOME_DA_MOBILIA[mobiliaDaOferta14(vida, o).nivel].toLowerCase()}</span>
        {motivo && <span className="oferta__motivo">{motivo}</span>}
      </span>
      <span className="oferta__preco">{dinheiroCurto(valor)}{o.modo === 'aluguel' ? <small>/mês · {renda >= 100 ? `${Math.round(valor / renda * 100)}% da renda` : 'sem renda no mês'}</small> : <small>à venda</small>}</span>
    </button>
  );
}

function DetalheImovel({ vida, agir, o, voltar }: { vida: Vida; agir: (a: Acao) => boolean; o: OfertaImovel; voltar: () => void }) {
  const m = modeloMoradia(o.modeloId);
  const naFamilia = moraComFamiliaDeOrigem(vida);
  const [financiar, setFinanciar] = useState(true);
  const [entradaPct, setEntradaPct] = useState<'min' | '30' | '50'>('min');
  const [prazo, setPrazo] = useState(30);
  const [morar, setMorar] = useState(true);
  const [dividir, setDividir] = useState(false);
  const [comMobilia, setComMobilia] = useState(true);
  const amigo = amigoParaDividir(vida);
  if (o.modo === 'aluguel') {
    const parte = dividir ? o.aluguel / 2 : o.aluguel;
    const acao: Acao = { tipo: naFamilia ? 'sair_de_casa' : 'trocar_moradia', ofertaId: o.id, dividirCom: dividir ? amigo?.id : undefined };
    const antes = orcamento(vida);
    return (
      <div className="detalhe">
        <button type="button" className="botao botao--discreto" onClick={voltar}>← Voltar às ofertas</button>
        <h3 className="detalhe__titulo">{m.nome.charAt(0).toUpperCase() + m.nome.slice(1)} {o.bairro}</h3>
        <p className="nota">{m.descricao} {o.detalhe.charAt(0).toUpperCase() + o.detalhe.slice(1)}. {o.aceitaPet ? 'Aceita animais.' : 'Não aceita animais.'}</p>
        <dl className="objeto__numeros">
          <div><dt>Aluguel</dt><dd>{dinheiroCheio(o.aluguel)}/mês</dd></div>
          {dividir && <div><dt>Sua parte</dt><dd>{dinheiroCheio(parte)}/mês</dd></div>}
          <div><dt>Para entrar</dt><dd>{dinheiroCheio(custoDeEntrada(vida, parte))}</dd></div>
          <div><dt>Hoje sobra</dt><dd>{dinheiroCurto(antes.sobra)}/mês</dd></div>
        </dl>
        {amigo && m.quartos >= 2 && o.modeloId !== 'republica' && (
          <label className="marcar"><input type="checkbox" checked={dividir} onChange={e => setDividir(e.target.checked)} /> Dividir com {amigo.nome}</label>
        )}
        <MobiliaDaOferta14 vida={vida} o={o} />
        <p className="nota">{naFamilia ? 'Sair de casa muda a conta: mercado, luz, internet, tudo passa a ser seu.' : 'A caução são dois aluguéis; a mudança, um frete.'}</p>
        <BotaoAcao vida={vida} acao={acao} agir={agir} variante="principal">{naFamilia ? 'Alugar e sair de casa' : 'Alugar e mudar'}</BotaoAcao>
      </div>
    );
  }
  const minimo = condicoesImovel(vida, o.preco, true);
  const entrada = entradaPct === 'min' ? minimo.entradaMinima : Math.round(o.preco * (entradaPct === '30' ? 0.3 : 0.5));
  const c = condicoesImovel(vida, o.preco, financiar, entrada, prazo);
  const prazos = [10, 20, 30, 35].filter(x => x <= c.prazoMaximo);
  const acao: Acao = { tipo: 'comprar_imovel', ofertaId: o.id, financiar, morar, entrada, prazo, ...(o.mobilia && morar && comMobilia ? { comMobilia: true } : {}) };
  return (
    <div className="detalhe">
      <button type="button" className="botao botao--discreto" onClick={voltar}>← Voltar às ofertas</button>
      <h3 className="detalhe__titulo">{m.nome.charAt(0).toUpperCase() + m.nome.slice(1)} {o.bairro}</h3>
      <p className="nota">{m.descricao} {o.detalhe.charAt(0).toUpperCase() + o.detalhe.slice(1)}.{o.estado === 'reforma' ? ' Vem com obra para fazer.' : ''}</p>
      <Escolha rotulo="Forma de pagamento" valor={financiar ? 'fin' : 'vista'} aoMudar={x => setFinanciar(x === 'fin')} opcoes={[{ id: 'fin', rotulo: 'Financiar' }, { id: 'vista', rotulo: 'À vista' }]} />
      {financiar && (
        <>
          <div className="campo"><span className="campo__rotulo">Entrada</span>
            <Escolha rotulo="Entrada" valor={entradaPct} aoMudar={setEntradaPct} opcoes={[{ id: 'min', rotulo: `Mínima (${Math.round(minimo.entradaMinima / o.preco * 100)}%)` }, { id: '30', rotulo: '30%' }, { id: '50', rotulo: '50%' }]} />
          </div>
          {prazos.length > 0 && (
            <div className="campo"><span className="campo__rotulo">Prazo</span>
              <Escolha rotulo="Prazo" valor={String(prazos.includes(prazo) ? prazo : prazos[prazos.length - 1])} aoMudar={x => setPrazo(Number(x))} opcoes={prazos.map(p => ({ id: String(p), rotulo: `${p} anos` }))} />
            </div>
          )}
        </>
      )}
      <dl className="objeto__numeros">
        <div><dt>Preço</dt><dd>{dinheiroCheio(o.preco)}</dd></div>
        {financiar ? <div><dt>Entrada</dt><dd>{dinheiroCheio(c.entrada)}</dd></div> : null}
        <div><dt>Escritura e impostos</dt><dd>{dinheiroCheio(c.custos)}</dd></div>
        {financiar && <div><dt>Parcela</dt><dd>{dinheiroCheio(c.parcela)}/mês</dd></div>}
        {financiar && <div><dt>Pesa na renda</dt><dd>{Math.round(c.peso * 100)}%</dd></div>}
        {financiar && <div><dt>Total pago no fim</dt><dd>{dinheiroCurto(c.total)}</dd></div>}
      </dl>
      {financiar && <p className="nota">Um financiamento é uma obrigação presa à casa: enquanto paga, a parte que já é sua cresce. {c.social ? 'Pela renda, entra num programa habitacional, com juro menor.' : ''}</p>}
      <MobiliaDaOferta14 vida={vida} o={o} />
      <AntesDeDecidir linhas={custosAntesDeComprarImovel(vida, o, morar)} />
      <label className="marcar"><input type="checkbox" checked={morar} onChange={e => setMorar(e.target.checked)} /> Morar lá (sem marcar: comprar para alugar)</label>
      {o.mobilia && morar && <label className="marcar"><input type="checkbox" checked={comMobilia} onChange={e => setComMobilia(e.target.checked)} /> Levar a mobília junto ({dinheiroCurto(mobiliaDaOferta14(vida, o).precoExtra)})</label>}
      <BotaoAcao vida={vida} acao={acao} agir={agir} variante="principal">{financiar ? 'Financiar e comprar' : 'Comprar à vista'}</BotaoAcao>
    </div>
  );
}

/** REWORK 12 · 10.2: antes de uma compra grande, o que ela custa todo mês, o que muda já e o que pode dar errado — sem prometer retorno. */
function AntesDeDecidir({ linhas }: { linhas: { rotulo: string; texto: string }[] }) {
  if (!linhas.length) return null;
  return (
    <div className="antes-de-decidir" role="group" aria-label="Antes de decidir">
      <p className="rotulo-pequeno">Antes de decidir</p>
      <dl>{linhas.map(l => <div key={l.rotulo}><dt>{l.rotulo}</dt><dd>{l.texto}</dd></div>)}</dl>
    </div>
  );
}

/* -------------------------------------------------------------- Veículos */

type FiltroCategoria = 'todas' | CategoriaVeiculo;
type FiltroCondicao = 'todos' | 'novos' | 'usados';
type Ordem = 'barato' | 'caro' | 'nova' | 'conforto' | 'nome';
/** VIDA 36 · o estado do catálogo de veículos, guardado por loja (sobrevive a abrir um veículo e voltar). */
interface EstadoCatalogoVeiculos { categoria: FiltroCategoria; condicao: FiltroCondicao; ordem: Ordem; busca: string; marca: string; faixa: '' | FaixaVeiculo; comparar: string[]; quantos: number }
const ESTADO_CATALOGO_INICIAL: EstadoCatalogoVeiculos = { categoria: 'todas', condicao: 'todos', ordem: 'barato', busca: '', marca: '', faixa: '', comparar: [], quantos: 20 };
const ORDEM_DE_VEICULOS: Record<Ordem, OrdemDeVeiculos> = { barato: 'menor', caro: 'maior', nova: 'nova', conforto: 'conforto', nome: 'nome' };


function Veiculos({ vida, agir, lugar }: { vida: Vida; agir: (a: Acao) => boolean; lugar: OfertaVeiculo['lugar'] }) {
  const { para, resto } = veiculosParaVoce(vida, lugar);
  // O catálogo DESTA loja (as categorias dela): a loja de motos e bicicletas não mostra carro.
  const catalogo = catalogoDeVeiculos(vida, lugar);
  const categorias = CATEGORIAS_DA_LOJA[lugar];
  const [vista, setVista] = useState<'loja' | 'catalogo'>('loja');
  const [aberta, setAberta] = useState<string | null>(null);
  const [verTudo, setVerTudo] = useState(false);
  // VIDA 36: os filtros e a comparação ficam aqui (e não no catálogo, que desmonta ao abrir um veículo): voltar mantém tudo.
  const [estados, setEstados] = useState<Record<string, EstadoCatalogoVeiculos>>({});
  const estado = estados[lugar] ?? ESTADO_CATALOGO_INICIAL;
  const mudarEstado = (p: Partial<EstadoCatalogoVeiculos>) => setEstados(x => ({ ...x, [lugar]: { ...(x[lugar] ?? ESTADO_CATALOGO_INICIAL), ...p } }));
  const escolhida = [...para.map(x => x.item), ...resto, ...catalogo].find(o => o.id === aberta);
  if (escolhida) return <DetalheVeiculo vida={vida} agir={agir} o={escolhida} voltar={() => setAberta(null)} />;
  return (
    <>
      <Escolha rotulo="O que ver" valor={vista} aoMudar={setVista} opcoes={[{ id: 'loja', rotulo: 'Para você, agora' }, { id: 'catalogo', rotulo: `Catálogo completo (${catalogo.length})` }]} />
      {vista === 'catalogo' ? <CatalogoVeiculos ofertas={catalogo} abrir={setAberta} categorias={categorias} estado={estado} mudar={mudarEstado} /> : (
        <>
          <p className="nota">{lugar === 'usados' ? 'Usado custa menos e dá mais oficina. Cada anúncio tem uma história.' : lugar === 'concessionaria' ? 'Zero quilômetro: garantia, cheiro de novo — e o valor cai assim que sai da loja.' : lugar === 'colecionador' ? 'Superesportivo perde muito valor nos primeiros anos; clássico anda com o mercado de colecionador — pode subir, pode cair. Oficina de marca, peça cara.' : lugar === 'nautica' ? 'Barco é caro de comprar e mais caro de manter: marina, seguro, combustível, o casco que pede cuidado.' : lugar === 'aeroclube' ? 'Avião é raro e caro: hangar, inspeção obrigatória, seguro — uma conta de empresa.' : 'Moto e bicicleta: baratas de manter, expostas no trânsito.'}{!vida.trabalho.licencas.includes('cnh') && (lugar === 'concessionaria' || lugar === 'usados') ? ` Sem ${habilitacaoDaVida(vida).a}, não dá para dirigir.` : !vida.trabalho.licencas.includes('cnh') && lugar === 'motos' ? ` Moto pede ${habilitacaoDaVida(vida).a}; bicicleta, não.` : ''}</p>
          {(lugar === 'nautica' || lugar === 'aeroclube') && (() => { const h = lugar === 'nautica' ? 'nautica' : temHabilitacao(vida, 'piloto') ? 'multimotor' : 'piloto'; return <div className="habilitacao"><p className="nota">Ter não é saber operar. {lugar === 'aeroclube' && h === 'multimotor' ? 'Você tem a licença de piloto. ' : ''}{leituraDaHabilitacao(vida, h)}{lugar === 'aeroclube' ? ' O jato executivo voa com tripulação própria.' : ''}</p><BotaoAcao vida={vida} acao={{ tipo: 'habilitacao', qual: h }} agir={agir} variante="discreto" ocultarBloqueado ocultarImpossivel>{h === 'nautica' ? 'Fazer o curso de habilitação náutica' : h === 'multimotor' ? 'Fazer a habilitação de multimotor' : 'Começar a formação de piloto'}</BotaoAcao></div>; })()}
          {para.length > 0 ? <><h3 className="subtitulo">Para você, agora</h3><ul className="ofertas">{para.map(x => <li key={x.item.id}><CartaoVeiculo o={x.item} motivo={x.motivo} abrir={() => setAberta(x.item.id)} /></li>)}</ul></>
            : <p className="nota">{motivoDeNadaCaber(vida, resto)}</p>}
          {resto.length > 0 && <h3 className="subtitulo">{para.length ? 'Os outros' : 'À venda'}, do mais barato ao mais caro</h3>}
          <ul className="ofertas ofertas--resto">{resto.slice(0, verTudo ? resto.length : 6).map(o => <li key={o.id}><CartaoVeiculo o={o} abrir={() => setAberta(o.id)} /></li>)}</ul>
          {resto.length > 6 && <button type="button" className="botao botao--discreto" aria-expanded={verTudo} onClick={() => setVerTudo(x => !x)}>{verTudo ? 'Mostrar menos' : `Ver todos os ${resto.length}`}</button>}
        </>
      )}
    </>
  );
}

/** Por que nada aparece "para você": a carteira, a idade, o dinheiro — dito, nunca escondido. */
function motivoDeNadaCaber(vida: Vida, resto: OfertaVeiculo[]): string {
  const barato = resto[0];
  if (!barato) return 'Nada à venda agora.';
  const m = modeloVeiculo(barato.modeloId);
  if (m.cnh && !vida.trabalho.licencas.includes('cnh')) return `Sem ${habilitacaoDaVida(vida).a}, nenhum destes sai da loja com você: ${habilitacaoDaVida(vida).escola === 'autoescola' ? 'a autoescola' : 'as aulas e a prova'} ficam em Compras, em Transporte.`;
  const d = disponibilidade(vida, { tipo: 'comprar_veiculo', ofertaId: barato.id, financiar: false });
  const f = disponibilidade(vida, { tipo: 'comprar_veiculo', ofertaId: barato.id, financiar: true });
  return `Nada cabe agora. O mais barato (${dinheiroCurto(barato.preco)}): ${d.motivo ?? 'à vista não dá'}${f.motivo && f.motivo !== d.motivo ? ` Financiado: ${f.motivo.charAt(0).toLowerCase() + f.motivo.slice(1)}` : ''}`;
}

/** A loja inteira da cidade: tudo o que está à venda, com busca, marca, tipo, faixa, ordem e comparação de até três. */
export function CatalogoVeiculos({ ofertas, abrir, categorias, estado, mudar }: { ofertas: OfertaVeiculo[]; abrir: (id: string) => void; categorias?: CategoriaVeiculo[]; estado: EstadoCatalogoVeiculos; mudar: (p: Partial<EstadoCatalogoVeiculos>) => void }) {
  // Os filtros de tipo saem das categorias que a loja vende (fonte única: `mercado.CATEGORIAS_DA_LOJA`).
  const cats = categorias ?? ([...new Set(ofertas.map(o => modeloVeiculo(o.modeloId).categoria))] as CategoriaVeiculo[]);
  const idBusca = useId();
  const idMarca = useId();
  const idOrdem = useId();
  const base = ofertas
    .filter(o => estado.categoria === 'todas' || modeloVeiculo(o.modeloId).categoria === estado.categoria)
    .filter(o => estado.condicao === 'todos' || (estado.condicao === 'usados') === o.usado);
  const fichasBase = base.map(fichaDoVeiculo);
  const lista = filtrarVeiculos(fichasBase, { texto: estado.busca, marca: estado.marca, faixa: estado.faixa, ordem: ORDEM_DE_VEICULOS[estado.ordem] }).map(f => f.oferta);
  const marcas = marcasDaVitrine(fichasBase);
  const comparadas = compararVeiculos(fichasBase, estado.comparar);
  const mudarFiltro = (p: Partial<EstadoCatalogoVeiculos>) => mudar({ ...p, quantos: 20 });
  const alternarComparacao = (id: string) => {
    const ja = estado.comparar.includes(id);
    mudar({ comparar: ja ? estado.comparar.filter(x => x !== id) : estado.comparar.length < LIMITE_DE_COMPARACAO ? [...estado.comparar, id] : estado.comparar });
  };
  return (
    <div className="catalogo-veiculos">
      <label className="catalogo__busca" htmlFor={idBusca}>
        <span className="sr-only">Procurar por marca ou modelo</span>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
        <input id={idBusca} type="search" value={estado.busca} onChange={e => mudarFiltro({ busca: e.target.value })} placeholder="Marca ou modelo" autoComplete="off" />
      </label>
      {cats.length > 1 && <Escolha rotulo="Tipo de veículo" valor={estado.categoria} aoMudar={c => mudarFiltro({ categoria: c })} opcoes={[{ id: 'todas', rotulo: 'Todos' }, ...cats.map(c => ({ id: c, rotulo: NOME_CATEGORIA[c].varios }))]} />}
      <Escolha rotulo="Novo ou usado" valor={estado.condicao} aoMudar={c => mudarFiltro({ condicao: c })} opcoes={[{ id: 'todos', rotulo: 'Novos e usados' }, { id: 'novos', rotulo: 'Novos' }, { id: 'usados', rotulo: 'Usados' }]} />
      <Escolha rotulo="Faixa de preço" valor={estado.faixa || 'qualquer'} aoMudar={f => mudarFiltro({ faixa: f === 'qualquer' ? '' : (f as FaixaVeiculo) })} opcoes={[{ id: 'qualquer', rotulo: 'Qualquer' }, { id: 'economica', rotulo: PALAVRA_FAIXA.economica }, { id: 'intermediaria', rotulo: PALAVRA_FAIXA.intermediaria }, { id: 'alta', rotulo: PALAVRA_FAIXA.alta }]} />
      <div className="catalogo-veiculos__barra">
        <label htmlFor={idMarca}>Marca <select id={idMarca} value={estado.marca} onChange={e => mudarFiltro({ marca: e.target.value })}><option value="">Todas</option>{marcas.map(m => <option key={m} value={m}>{m}</option>)}</select></label>
        <label htmlFor={idOrdem}>Ordenar <select id={idOrdem} value={estado.ordem} onChange={e => mudarFiltro({ ordem: e.target.value as Ordem })}><option value="barato">Mais barato</option><option value="caro">Mais caro</option><option value="nova">Ano mais novo</option><option value="conforto">Mais confortável</option><option value="nome">Nome</option></select></label>
        <p className="catalogo__conta" aria-live="polite">{lista.length} à venda{estado.busca.trim() ? ` para "${estado.busca.trim()}"` : ''}</p>
      </div>
      {comparadas.length >= 2 && <TabelaDeComparacao fichas={comparadas} tirar={alternarComparacao} />}
      {lista.length === 0 ? <p className="nota">Nada com esse filtro.</p> : (
        <ul className="ofertas">{lista.slice(0, estado.quantos).map(o => (
          <li key={o.id}>
            <CartaoVeiculo o={o} abrir={() => abrir(o.id)} />
            <label className="catalogo__comparar"><input type="checkbox" checked={estado.comparar.includes(o.id)} disabled={!estado.comparar.includes(o.id) && estado.comparar.length >= LIMITE_DE_COMPARACAO} onChange={() => alternarComparacao(o.id)} /> Comparar{!estado.comparar.includes(o.id) && estado.comparar.length >= LIMITE_DE_COMPARACAO ? ` (até ${LIMITE_DE_COMPARACAO})` : ''}</label>
          </li>
        ))}</ul>
      )}
      {lista.length > estado.quantos && <button type="button" className="botao botao--discreto" onClick={() => mudar({ quantos: estado.quantos + 20 })}>{`Mostrar mais ${Math.min(20, lista.length - estado.quantos)} (faltam ${lista.length - estado.quantos})`}</button>}
    </div>
  );
}

/** VIDA 36 · a comparação lado a lado (até três): o que cada um traz e custa, com os números do catálogo. */
function TabelaDeComparacao({ fichas, tirar }: { fichas: FichaDeVeiculo[]; tirar: (id: string) => void }) {
  const pct = (x: number) => `${(x * 100).toFixed(1).replace('.', ',')}% do valor ao ano`;
  const linhas: { rotulo: string; valor: (f: FichaDeVeiculo) => string }[] = [
    { rotulo: 'Preço', valor: f => dinheiroCurto(f.preco) },
    { rotulo: 'Ano', valor: f => String(f.oferta.anoFabricacao) },
    { rotulo: 'Novo ou usado', valor: f => (f.usado ? 'usado' : 'novo, zero km') },
    { rotulo: 'Classe', valor: f => f.classe },
    { rotulo: 'Lugares', valor: f => String(f.lugares) },
    { rotulo: 'Conforto', valor: f => `${f.conforto} de 5` },
    { rotulo: 'Habilitação', valor: f => (f.cnh ? 'exige habilitação' : 'não exige') },
    { rotulo: 'Idade mínima', valor: f => `${f.idadeMin} anos` },
    { rotulo: 'Custo mensal de uso', valor: f => dinheiroCurto(f.usoMensal) },
    { rotulo: 'IPVA e seguro', valor: f => pct(f.taxaAnual) },
  ];
  return (
    <section className="comparacao" aria-label="Comparação de veículos">
      <table className="comparacao__tabela">
        <caption>Comparando {fichas.length} modelos</caption>
        <thead><tr><th scope="col">&nbsp;</th>{fichas.map(f => <th scope="col" key={f.oferta.id}>{f.nome}<br /><button type="button" className="botao botao--discreto" onClick={() => tirar(f.oferta.id)}>Tirar da comparação</button></th>)}</tr></thead>
        <tbody>{linhas.map(l => <tr key={l.rotulo}><th scope="row">{l.rotulo}</th>{fichas.map(f => <td key={f.oferta.id}>{l.valor(f)}</td>)}</tr>)}</tbody>
      </table>
    </section>
  );
}

/** O nome (marca e modelo), a linha de vitrine (acabamento, classe, faixa) e a descrição. */
function vitrine(o: OfertaVeiculo): { nome: string; linha: string; descricao: string } {
  const m = modeloVeiculo(o.modeloId);
  const x = versaoVeiculo(o.versaoId);
  if (!x) return { nome: capitalizar(m.nome), linha: m.nome, descricao: m.descricao };
  return { nome: nomeDaVersao(x), linha: [x.acabamento, x.dica, PALAVRA_FAIXA[x.faixa]].filter(Boolean).join(' · '), descricao: x.descricao ?? m.descricao };
}

/** "vermelho", "preta": a cor do anúncio, concordando com o veículo. */
const corDoAnuncio = (o: OfertaVeiculo) => corConcordada(o.corNome, vecFeminino({ versaoId: o.versaoId, modeloId: o.modeloId }));

function CartaoVeiculo({ o, motivo, abrir }: { o: OfertaVeiculo; motivo?: string; abrir: () => void }) {
  const vt = vitrine(o);
  const forma = formaDaVersao(versaoVeiculo(o.versaoId), o.modeloId);
  return (
    <button type="button" className="oferta oferta--veiculo" onClick={abrir}>
      <span className="oferta__veiculo" style={{ ['--cor-veiculo' as string]: o.cor }}><DesenhoVeiculo forma={forma} semente={o.versaoId ?? o.modeloId} cor={o.cor} estado={o.estado} largura={72} rotulo={`${NOME_FORMA[forma]}, ${corDoAnuncio(o)}`} /></span>
      <span className="oferta__texto">
        <strong>{vt.nome} {o.anoFabricacao}</strong>
        <span><span className="oferta__cor" style={{ ['--cor-veiculo' as string]: o.cor }}>{corDoAnuncio(o)}</span> · {o.usado ? 'usado' : 'novo, zero km'} · {vt.linha}</span>
        {o.nota55 && <span>{o.nota55}</span>}
        {o.usado && <span>{`${o.historico} · ${o.estado >= 80 ? 'bem conservado' : o.estado >= 60 ? 'marcas de uso' : 'cansado'}`}</span>}
        {motivo && <span className="oferta__motivo">{motivo}</span>}
      </span>
      <span className="oferta__preco">{dinheiroCurto(o.preco)}</span>
    </button>
  );
}

function DetalheVeiculo({ vida, agir, o, voltar }: { vida: Vida; agir: (a: Acao) => boolean; o: OfertaVeiculo; voltar: () => void }) {
  const m = modeloVeiculo(o.modeloId);
  const x = versaoVeiculo(o.versaoId);
  const vt = vitrine(o);
  const [financiar, setFinanciar] = useState(false);
  const [entradaPct, setEntradaPct] = useState<'min' | '50'>('min');
  const entrada = Math.round(o.preco * (entradaPct === 'min' ? 0.2 : 0.5));
  const c = condicoesVeiculo(vida, o.preco, financiar, entrada);
  const uso = x?.usoMensal ?? m.usoMensal;
  const lugares = x?.lugares ?? m.lugares;
  return (
    <div className="detalhe">
      <button type="button" className="botao botao--discreto" onClick={voltar}>← Voltar</button>
      <div className="detalhe__veiculo"><DesenhoVeiculo forma={formaDaVersao(x, o.modeloId)} semente={o.versaoId ?? o.modeloId} cor={o.cor} estado={o.estado} largura={200} rotulo={`${NOME_FORMA[formaDaVersao(x, o.modeloId)]}, ${corDoAnuncio(o)}`} /></div>
      <h3 className="detalhe__titulo">{vt.nome} {corDoAnuncio(o)} {o.anoFabricacao}</h3>
      <p className="nota">{o.usado ? 'Usado' : 'Novo, zero km'} · {vt.linha}</p>
      <p className="nota">{vt.descricao}{o.usado ? ` Anúncio: ${o.historico}.` : ''}</p>
      {o.preco >= 8000 && <Escolha rotulo="Forma de pagamento" valor={financiar ? 'fin' : 'vista'} aoMudar={y => setFinanciar(y === 'fin')} opcoes={[{ id: 'vista', rotulo: 'À vista' }, { id: 'fin', rotulo: 'Financiar' }]} />}
      {financiar && <div className="campo"><span className="campo__rotulo">Entrada</span><Escolha rotulo="Entrada" valor={entradaPct} aoMudar={setEntradaPct} opcoes={[{ id: 'min', rotulo: '20%' }, { id: '50', rotulo: '50%' }]} /></div>}
      <dl className="objeto__numeros">
        <div><dt>Preço</dt><dd>{dinheiroCheio(o.preco)}</dd></div>
        {financiar && <div><dt>Parcela</dt><dd>{dinheiroCheio(c.parcela)} × {c.meses}</dd></div>}
        {financiar && <div><dt>Total pago</dt><dd>{dinheiroCurto(c.total)}</dd></div>}
        <div><dt>{m.raro ? 'Para manter' : 'Para rodar'}</dt><dd>uns {dinheiroCurto(uso)}/mês{m.taxaAnual ? (m.categoria === 'embarcacao' ? ' + seguro e marina' : m.categoria === 'aeronave' ? ' + seguro, hangar e inspeção' : ` + ${textoLocal(vida, 'impostoVeiculo')} e seguro`) : ''}{m.tripulacao ? ` + tripulação, ${dinheiroCurto(m.tripulacao)}/mês` : ''}</dd></div>
        <div><dt>Tipo</dt><dd>{NOME_FORMA[formaDaVersao(x, o.modeloId)]}</dd></div>
        {m.categoria === 'carro' && <div><dt>Lugares</dt><dd>{lugares}</dd></div>}
      </dl>
      <AntesDeDecidir linhas={custosAntesDeComprarVeiculo(vida, o)} />
      {m.habilitacao && <p className="nota">{leituraDaHabilitacao(vida, m.habilitacao)}</p>}
      {m.tripulacao && <p className="nota">Voa com tripulação contratada (dois pilotos com a habilitação do tipo): você não pilota.</p>}
      {m.patrimonioMin && <p className="nota">Quem vende pede patrimônio de pelo menos {dinheiroCurto(m.patrimonioMin)}.</p>}
      {dependeDosResponsaveis(vida) && m.categoria === 'bicicleta'
        ? <PedidoDeVeiculo vida={vida} modeloId={m.id} preco={o.preco} agir={agir} />
        : <BotaoAcao vida={vida} acao={{ tipo: 'comprar_veiculo', ofertaId: o.id, financiar, entrada }} agir={agir} variante="principal">{financiar ? 'Financiar' : 'Comprar'}</BotaoAcao>}
    </div>
  );
}

/* --------------------------------------------------------------- Oficina */

function Oficina({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const lista = vida.financas.bens.filter(b => b.tipo === 'veiculo');
  if (!lista.length) return <p className="nota">Nenhum veículo para cuidar.</p>;
  return (
    <ul className="ofertas">
      {lista.map(b => b.tipo === 'veiculo' && (
        <li key={b.id} className="oficina">
          <div className="oferta oferta--estatica">
            <DesenhoVeiculo forma={formaDaVersao(versaoVeiculo(b.versaoId), b.modeloId)} semente={b.id} versaoId={b.versaoId} cor={corDoVeiculo(b, modeloVeiculo(b.modeloId).categoria).cor} estado={b.estado} mods={b.mods} largura={64} />
            <span className="oferta__texto"><strong>{capitalizar(nomeComCor(b))} {b.anoFabricacao ?? ''}</strong><span>{estadoDoVeiculo(b)}{b.problema ? ` — ${dinheiroCheio(b.problema.custo)}` : ''}</span></span>
          </div>
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'consertar' }} agir={agir} ocultarBloqueado>Consertar</BotaoAcao>
            <BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'adiar' }} agir={agir} variante="discreto" ocultarBloqueado>Adiar</BotaoAcao>
            <BotaoAcao vida={vida} acao={{ tipo: 'veiculo', bemId: b.id, oque: 'revisao' }} agir={agir} variante="discreto" ocultarBloqueado>{`Revisão (${dinheiroCurto(custoRevisao(vida, b))})`}</BotaoAcao>
            <BotaoAcao vida={vida} acao={{ tipo: 'vender_bem', bemId: b.id }} agir={agir} variante="discreto">Vender</BotaoAcao>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------------------------------------------- Banco */

function Banco({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [aba, setAba] = useState<'guardar' | 'emprestimo'>('guardar');
  return (
    <>
      <Escolha rotulo="No banco" valor={aba} aoMudar={setAba} opcoes={[{ id: 'guardar', rotulo: 'Guardar e investir' }, { id: 'emprestimo', rotulo: 'Empréstimo' }]} />
      {aba === 'guardar' ? <Guardar vida={vida} agir={agir} /> : <Emprestimo vida={vida} agir={agir} />}
    </>
  );
}

function Guardar({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [escolhido, setEscolhido] = useState<Produto | null>(null);
  const [valor, setValor] = useState(0);
  const [verTodos, setVerTodos] = useState(false);
  const sug = investimentosParaVoce(vida);
  const seg = seguranca(vida);
  const conta = Math.max(0, Math.round(vida.financas.conta));
  const lista = verTodos ? PRODUTOS : PRODUTOS.filter(p => sug.some(s => s.item.id === p.id) || aplicacao(vida, p.id));
  const p = escolhido ? produto(escolhido) : undefined;
  const ap = escolhido ? aplicacao(vida, escolhido) : undefined;
  const sugestoes = [500, 1000, 5000, 20000].filter(x => x <= conta);
  return (
    <>
      <p className="nota">Na conta: {dinheiroCheio(conta)}. {seg.texto}</p>
      <ul className="produtos">
        {lista.map(x => {
          const s = sug.find(y => y.item.id === x.id);
          const a = aplicacao(vida, x.id);
          return (
            <li key={x.id}>
              <button type="button" className={`produto${escolhido === x.id ? ' produto--ativo' : ''}`} aria-pressed={escolhido === x.id} onClick={() => { setEscolhido(x.id); setValor(0); }}>
                <span className="produto__nome">{x.nome}</span>
                <span className="produto__risco"><span className="escala escala--pequena" aria-hidden>{[1, 2, 3, 4, 5].map(k => <span key={k} className={`escala__marca${k <= x.risco ? ' escala__marca--cheia' : ''}`} />)}</span>{PALAVRA_RISCO[x.risco]}</span>
                <span className="produto__oque">{x.oque}</span>
                {s && <span className="oferta__motivo">{s.motivo}</span>}
                {a && <span className="produto__tem">Você tem {dinheiroCurto(a.valor)} aqui.</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {!verTodos && <button type="button" className="botao botao--discreto" onClick={() => setVerTodos(true)}>Ver todos os jeitos de guardar</button>}
      {p && (
        <div className="detalhe">
          <h3 className="detalhe__titulo">{p.nome}</h3>
          <ul className="fatos">
            <li><strong>Num ano ruim:</strong> {p.riscoTexto}</li>
            <li><strong>Para tirar:</strong> {p.liquidez}</li>
            <li><strong>Faz sentido para:</strong> {p.horizonte}</li>
            <li><strong>Renda:</strong> {p.renda ?? 'Não paga nada na conta: o rendimento fica dentro, e só vira dinheiro quando você tira.'}</li>
          </ul>
          <label className="campo">
            <span className="campo__rotulo">Quanto</span>
            <input type="number" inputMode="numeric" min={0} step={100} value={valor ? Math.round(emMoedaLocal(valor)) : ''} placeholder={`valor (${simboloDaMoeda(moedaDoPais())})`} onChange={e => setValor(Math.max(0, Math.round(daMoedaLocal(Number(e.target.value)))))} />
          </label>
          {sugestoes.length > 0 && <div className="fichas-valor">{sugestoes.map(x => <button key={x} type="button" className="ficha-valor" onClick={() => setValor(x)}>{dinheiroCurto(x)}</button>)}<button type="button" className="ficha-valor" onClick={() => setValor(conta)}>Tudo ({dinheiroCurto(conta)})</button></div>}
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} acao={{ tipo: 'investir', destino: p.id, valor }} agir={agir} aoAgir={() => setValor(0)}>Aplicar</BotaoAcao>
            {ap && <BotaoAcao vida={vida} acao={{ tipo: 'resgatar', origem: p.id, valor: Math.min(valor || ap.valor, ap.valor) }} agir={agir} variante="discreto" aoAgir={() => setValor(0)}>{valor ? `Tirar ${dinheiroCurto(Math.min(valor, ap.valor))}` : `Tirar tudo (${dinheiroCurto(ap.valor)})`}</BotaoAcao>}
          </div>
        </div>
      )}
    </>
  );
}

function Emprestimo({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [valor, setValor] = useState(5000);
  const [meses, setMeses] = useState(24);
  const c = condicoesEmprestimo(vida, valor, meses);
  return (
    <div className="detalhe">
      <p className="nota">{c.consignado ? `Com salário garantido ou aposentadoria, o banco oferece ${textoLocal(vida, 'consignado')}: a parcela sai direto do pagamento, com juro menor.` : 'Empréstimo pessoal: juro alto. Ajuda a atravessar um aperto — e pesa todo mês depois.'} Pela sua renda, até {dinheiroCurto(c.maximo)}.</p>
      <label className="campo"><span className="campo__rotulo">Quanto</span><input type="number" inputMode="numeric" min={0} step={500} value={valor ? Math.round(emMoedaLocal(valor)) : ''} placeholder={`valor (${simboloDaMoeda(moedaDoPais())})`} onChange={e => setValor(Math.max(0, Math.round(daMoedaLocal(Number(e.target.value)))))} /></label>
      <div className="campo"><span className="campo__rotulo">Em quantas vezes</span><Escolha rotulo="Prazo" valor={String(meses)} aoMudar={x => setMeses(Number(x))} opcoes={[12, 24, 48, ...(c.consignado ? [72] : [])].map(x => ({ id: String(x), rotulo: `${x}×` }))} /></div>
      <dl className="objeto__numeros">
        <div><dt>Parcela</dt><dd>{dinheiroCheio(c.parcela)}</dd></div>
        <div><dt>Total pago</dt><dd>{dinheiroCheio(c.total)}</dd></div>
        <div><dt>Juros no total</dt><dd>{dinheiroCheio(c.total - valor)}</dd></div>
      </dl>
      <BotaoAcao vida={vida} acao={{ tipo: 'emprestimo', valor, meses }} agir={agir}>Pegar o empréstimo</BotaoAcao>
    </div>
  );
}

/* ---------------------------------------------------------------- Abrigo */

function Abrigo({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const { para, resto } = animaisParaVoce(vida);
  const [verTodos, setVerTodos] = useState(false);
  const lista = verTodos ? [...para.map(x => x.item), ...resto] : para.map(x => x.item);
  const motivo = (a: AnimalDoAbrigo) => para.find(x => x.item.id === a.id)?.motivo;
  const familia = vinculosVivos(vida).filter(x => x.p.especie && !x.vin.convivio.includes('casa') && x.p.pet?.tutor !== 'eu' && x.p.municipioId === vida.moradia.municipioId && x.vin.proximidade >= 30 && idadePessoa(vida, x.p) >= 0);
  return (
    <>
      <p className="nota">Um bicho não é um objeto: mora junto, pede tempo, ração, vacina, veterinário — e vive bem menos que a gente. {idade(vida) < 18 ? '' : 'Adotar é de graça; cuidar, não.'}</p>
      {familia.length > 0 && !moraComFamiliaDeOrigem(vida) && (
        <div className="aviso-suave">
          {familia.map(x => <BotaoAcao key={x.p.id} vida={vida} acao={{ tipo: 'levar_pet', petId: x.p.id }} agir={agir} variante="discreto">{`Trazer ${x.p.nome}, que ficou na casa da família`}</BotaoAcao>)}
        </div>
      )}
      <ul className="animais">
        {lista.map(a => {
          const d = disponibilidade(vida, { tipo: 'adotar_pet', animalId: a.id });
          return (
            <li key={a.id} className="animal">
              <Retrato visual={undefined} genero={a.genero} idade={a.idade} semente={a.id} tamanho={64} especie={a.especie} porte={a.porte} rotulo={a.nome} />
              <div className="animal__texto">
                <strong>{a.nome}</strong>
                <span>{capitalizar(palavraDoBicho(a.especie, a.genero, false))}{a.especie === 'cachorro' ? ` de porte ${a.porte === 'medio' ? 'médio' : a.porte}` : ''} · {a.idade === 0 ? 'filhote' : `${a.idade} ${a.idade === 1 ? 'ano' : 'anos'}`}</span>
                <span className="animal__jeito">{a.jeito.charAt(0).toUpperCase() + a.jeito.slice(1)}. {a.historia.charAt(0).toUpperCase() + a.historia.slice(1)}.</span>
                {motivo(a) && podeTentar(d) && <span className="oferta__motivo">{motivo(a)}</span>}
              </div>
              <BotaoAcao vida={vida} acao={{ tipo: 'adotar_pet', animalId: a.id }} agir={agir}>Adotar</BotaoAcao>
            </li>
          );
        })}
      </ul>
      {!verTodos && resto.length > 0 && <button type="button" className="botao botao--discreto" onClick={() => setVerTodos(true)}>Ver os outros {resto.length}</button>}
    </>
  );
}

/* ---------------------------------------------------------- Loja de animais */

/**
 * A loja de animais e os criadouros autorizados: só o que se pode ter. Cada
 * bicho diz quanto vive, quanto custa por mês, quanto tempo pede e o que a
 * lei exige (silvestre nativo só com nota fiscal e marcação).
 */
function LojaDeAnimais({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const lista = ofertasDePets(vida);
  const custo = economiaLocal(vida.moradia.municipioId).custo;
  return (
    <>
      <p className="nota">Aqui só se vende o que a lei permite: aves domésticas, roedores, coelhos, peixes — e silvestres de criadouro autorizado {textoLocal(vida, 'orgaoAmbiental').replace(/^o /, 'pelo ').replace(/^a /, 'pela ')}, com nota fiscal e marcação. Macaco, cobra e bicho tirado do mato não se compram: é crime ({textoLocal(vida, 'leiDeFauna')}).</p>
      <ul className="animais">
        {lista.map((o: OfertaDePet) => {
          const a = animal(o.especie);
          return (
            <li key={o.id} className="animal">
              <Retrato visual={undefined} genero={o.genero} idade={o.idade} semente={o.id} tamanho={64} especie={o.especie} rotulo={o.nome} />
              <div className="animal__texto">
                <strong>{capitalizar(palavraDoBicho(o.especie, o.genero, false))}</strong>
                <span>{a.descricao}</span>
                <span className="animal__jeito">Vive uns {a.vida[0]} a {a.vida[1]} anos · uns {dinheiroCurto(a.custo * custo)}/mês{a.semana >= 0.15 ? ' · pede tempo todo dia' : a.semana > 0 ? ' · pede um pouco de tempo' : ''}{a.espaco === 'quintal' ? ' · precisa de quintal' : a.espaco === 'espaco' ? ' · precisa de espaço' : ''}</span>
                {o.documentos && <span className="oferta__motivo">{o.documentos}</span>}
              </div>
              <BotaoAcao vida={vida} acao={{ tipo: 'comprar_pet', ofertaId: o.id }} agir={agir}>{`Comprar (${dinheiroCurto(o.preco)})`}</BotaoAcao>
            </li>
          );
        })}
      </ul>
      {lista.length === 0 && <p className="nota">Nada à venda por aqui este ano.</p>}
    </>
  );
}
