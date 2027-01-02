/**
 * Os lugares da cidade: imobiliária, concessionária, usados, motos e
 * bicicletas, oficina, banco, abrigo. Cada um mostra primeiro o que faz
 * sentido para esta vida (com o motivo) e deixa ver o resto. Comprar algo
 * importante é um pequeno percurso: escolher, entender a condição, ver como
 * fica o orçamento, confirmar — sem oito telas.
 */

import { Voltar67 } from '../../v67/Voltar67';
import { Abas67 } from '../../v67/Abas67';
import { MobiliaDaOferta14 } from '../../v14/moveis/Moveis14';
import { mobiliaDaOferta14 } from '../../../motor/v14/moveis/moveis14';
import { NOME_DA_MOBILIA } from '../../../motor/dados14/moveis/catalogo';
import { PedidoDeCompra  } from '../Alcance';
import { dependeDosResponsaveis } from '../../../motor/sistemas/pedidosDaCrianca';
import { CLINICAS, PROCEDIMENTOS, emRecuperacao, precoDoProcedimento, revisavel, riscoDe, type Clinica } from '../../../motor/sistemas/estetica';
import { municipio } from '../../../motor/dados/lugares';
import { atividadesQueAjuda, coisasDaLoja, efeitoEmPalavras, precoDaCoisa, temCoisa, temLojaNaCidade } from '../../../motor/sistemas/coisas';
import { NOME_LOJA, type Coisa, type LojaDeCoisas } from '../../../motor/dados/coisas';
import { modeloRotina } from '../../../motor/sistemas/rotinas';
import { daMoedaLocal, emMoedaLocal, moedaDoPais, simboloDaMoeda } from '../../../motor/mundo/moeda';
import { textoLocal } from '../../../motor/mundo/locais';
import { useState } from 'react';
const Pesados69 = sobDemanda(() => import('../../v69/loja/Pesados69').then(m => m.Pesados69));
import type { Produto, Vida } from '../../../motor/tipos';
import { condicoesImovel, condicoesEmprestimo, disponibilidade, type Acao } from '../../../motor/acoes';
import { idade } from '../../../motor/nucleo';
import { podeTentar } from '../../../motor/plausibilidade';
import { formaDaVersao, modeloMoradia, modeloVeiculo, versaoVeiculo  } from '../../../motor/dados/bens';
import { PRODUTOS, PALAVRA_RISCO, produto } from '../../../motor/dados/investimentos';
import { imoveisParaVoce, investimentosParaVoce  } from '../../../motor/sistemas/relevancia';
import { aplicacao } from '../../../motor/sistemas/investimentos';
import { rendaPropriaMensal, seguranca, orcamento } from '../../../motor/sistemas/dinheiro';
import { rendaComFretes58 } from '../../../motor/sistemas/posse58';
import { amigosParaDividir, custoDeEntrada } from '../../../motor/sistemas/moradia';
import { moraComFamiliaDeOrigem } from '../../../motor/sistemas/domicilio';
import { estadoDoVeiculo, custoRevisao, nomeComCor  } from '../../../motor/sistemas/veiculos';
import type { OfertaImovel } from '../../../motor/sistemas/mercado';
import { BotaoAcao, Escolha, Folha } from '../../comum';
import { sobDemanda } from '../../util/sobDemanda';
import { AntesDeDecidir } from '../../v69/loja/AntesDeDecidir69';
import { Veiculos69 } from '../../v69/loja/Veiculos69';
import '../../v70/lar70.css';
/** 12.4.1: a loja por dentro (com a figura que veste a peça), sob demanda. */
export const LojaDaVida = sobDemanda(() => import('./Lojas').then(m => m.LojaDaVida));
import { estabelecimento } from '../../../motor/dados/lojas';
import { Retrato } from '../../avatar/Retrato';
import { Figura } from '../../avatar/Figura';
import { corpoDaFigura } from '../../../motor/sistemas/silhueta';
import { DesenhoVeiculo, MiniaturaDaCasa } from './Desenhos';
import { DesenhoObjeto } from './Objetos';
import { chaveDaFachada, corDoVeiculo, fachadaDe, variantesDaCoisa } from '../../../motor/dados/pertences';
import { BALCOES, ESTILOS, ITENS_ESTILO, type CategoriaItem } from '../../../motor/dados/estilo';
import { itemDeEstiloAVenda } from '../../../motor/eras/base/moda';
import { precoDoItem, temItem } from '../../../motor/sistemas/estilo';

const capitalizar = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
import { LOJAS_DE_COLECAO, type LojaDeColecao } from '../../../motor/dados/colecionaveis';
import type { PartePatrimonio } from '../Patrimonio';
import { Colecao69 } from '../../v69/loja/Colecao69';
import { Abrigo69, Exoticos69, LojaDeAnimais69 } from '../../v69/loja/Bichos69';
import { MercadoParaleloDaCidade } from './LugaresDoLuxo';
import { MERCADOS_PARALELOS, type MercadoParalelo } from '../../../motor/sistemas/paralelos';
import { custosAntesDeComprarImovel  } from '../../leituraPatrimonio';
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

/** VIDA 69: as lojas na forma nova (seções, lista, produto) usam a folha ampla. */
const naForma69 = (q: QualLugar) => q.startsWith('loja:') || ['concessionaria', 'usados', 'motos', 'nautica', 'aeroclube', 'colecionador', 'pesados', 'exoticos', 'abrigo', 'pets'].includes(q) || q in LOJAS_DE_COLECAO;

export function Lugar({ vida, agir, qual, aoFechar, trocar, verNoPatrimonio }: Props) {
  // Depois de uma ação que muda a vida (comprou, alugou), a folha fecha.
  const agirEFechar = (a: Acao) => { const ok = agir(a); if (ok) aoFechar(); return ok; };
  // REWORK 12.2 · PAT-12.2-01: o que se compra e vira patrimônio diz onde ficou (e leva até lá).
  const [comprou, setComprou] = useState<PartePatrimonio | null>(null);
  const agirEVer = (parte: PartePatrimonio) => (a: Acao) => { const ok = agir(a); if (ok && (a.tipo === 'comprar_item' || (a.tipo === 'personalizar' && a.op.o === 'look69') || a.tipo === 'colecao_comprar' || a.tipo === 'paralelo')) setComprou(parte); return ok; };
  return (
    <Folha titulo={tituloDe(qual)} rotulo={tituloDe(qual)} aoFechar={aoFechar} largura={naForma69(qual) ? 'ampla' : 'larga'}>
      <div className="lugar-folha">
        {(qual === 'alugar' || qual === 'comprar') && (
          <>
            <Abas67 rotulo="Alugar ou comprar" atual={qual} aoMudar={x => trocar(x)} itens={[{ id: 'alugar', rotulo: 'Alugar' }, { id: 'comprar', rotulo: 'Comprar' }]} />
            <Imobiliaria vida={vida} agir={agirEFechar} modo={qual === 'alugar' ? 'aluguel' : 'venda'} />
          </>
        )}
        {(qual === 'concessionaria' || qual === 'usados' || qual === 'motos' || qual === 'nautica' || qual === 'aeroclube' || qual === 'colecionador') && <Veiculos69 key={qual} vida={vida} agir={a => (a.tipo === 'comprar_veiculo' ? agirEFechar(a) : agir(a))} lugar={qual} />}
        {qual === 'pesados' && <Pesados69 vida={vida} agir={agir} comHabilitacao />}
        {comprou && verNoPatrimonio && <p className="lugar-comprou" role="status">Comprado — já está no seu patrimônio. <button type="button" className="link" onClick={() => verNoPatrimonio(comprou)}>Ver no patrimônio →</button></p>}
        {qual in LOJAS_DE_COLECAO && <Colecao69 key={qual} vida={vida} agir={agirEVer('colecao')} loja={qual as LojaDeColecao} />}
        {qual === 'exoticos' && <Exoticos69 vida={vida} agir={agirEFechar} agirSemFechar={agir} />}
        {qual in MERCADOS_PARALELOS && <MercadoParaleloDaCidade vida={vida} agir={agirEVer('colecao')} mercado={qual as MercadoParalelo} />}
        {qual === 'oficina' && <Oficina vida={vida} agir={agir} />}
        {qual === 'banco' && <Banco vida={vida} agir={agir} />}
        {qual === 'abrigo' && <Abrigo69 vida={vida} agir={agirEFechar} />}
        {qual === 'pets' && <LojaDeAnimais69 vida={vida} agir={agirEFechar} />}
        {qual === 'estilo' && <LojaDeEstilo vida={vida} agir={agirEVer('objetos')} />}
        {qual === 'clinica' && <ClinicaEstetica vida={vida} agir={agirEFechar} />}
        {(LOJAS_DE_COISAS as string[]).includes(qual) && <LojaDeCoisasDaVida vida={vida} agir={agir} loja={qual as LojaDeCoisas} />}
        {qual.startsWith('loja:') && <LojaDaVida key={qual} vida={vida} agir={agirEVer('objetos')} lojaId={qual.slice(5)} />}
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
      <Abas67 nivel={3} rotulo="Clínica" atual={clinica} aoMudar={setClinica} itens={(Object.keys(CLINICAS) as Clinica[]).map(k => ({ id: k, rotulo: CLINICAS[k].nome }))} />
      <p className="nota">{c.sobre}</p>
      <Abas67 nivel={3} rotulo="Área" itens={[{ id: 'rosto' as const, rotulo: 'Rosto' }, { id: 'corpo' as const, rotulo: 'Corpo' }, { id: 'funcional' as const, rotulo: 'Funcionais e reparadores' }]} atual={area} aoMudar={setArea} />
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
      <Abas67 nivel={3} rotulo="Balcão" atual={balcao} aoMudar={setBalcao} itens={BALCOES.map(b => ({ id: b.id, rotulo: b.nome }))} />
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

/** VIDA 77: acima de duas rendas a porcentagem não diz nada (já apareceu "295600% da renda"); aí a frase diz o que é. */
export const pesoDoAluguel77 = (valor: number, renda: number): string => renda <= 0 ? 'sem renda no mês' : valor > renda * 2 ? 'muito acima da sua renda' : `${Math.round(valor / renda * 100)}% da renda`;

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
      <span className="oferta__preco">{dinheiroCurto(valor)}{o.modo === 'aluguel' ? <small>/mês · {pesoDoAluguel77(valor, renda)}</small> : <small>à venda</small>}</span>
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
  // VIDA 70: com quem dividir, um amigo por quarto.
  const [comQuem, setComQuem] = useState<string[]>([]);
  const [comMobilia, setComMobilia] = useState(true);
  if (o.modo === 'aluguel') {
    const cabem = o.modeloId === 'republica' ? 0 : Math.min(3, m.quartos - 1), amigos = cabem ? amigosParaDividir(vida).slice(0, 6) : [];
    const parte = o.aluguel / (1 + comQuem.length);
    const acao: Acao = { tipo: naFamilia ? 'sair_de_casa' : 'trocar_moradia', ofertaId: o.id, dividirCom: comQuem.length ? comQuem : undefined };
    const antes = orcamento(vida);
    return (
      <div className="detalhe">
        <Voltar67 rotulo="Voltar às ofertas" ir={voltar} />
        <h3 className="detalhe__titulo">{m.nome.charAt(0).toUpperCase() + m.nome.slice(1)} {o.bairro}</h3>
        <p className="nota">{m.descricao} {o.detalhe.charAt(0).toUpperCase() + o.detalhe.slice(1)}. {o.aceitaPet ? 'Aceita animais.' : 'Não aceita animais.'}</p>
        <dl className="objeto__numeros">
          <div><dt>Aluguel</dt><dd>{dinheiroCheio(o.aluguel)}/mês</dd></div>
          {comQuem.length > 0 && <div><dt>Sua parte</dt><dd>{dinheiroCheio(parte)}/mês</dd></div>}
          <div><dt>Para entrar</dt><dd>{dinheiroCheio(custoDeEntrada(vida, parte))}</dd></div>
          <div><dt>Hoje sobra</dt><dd>{dinheiroCurto(antes.sobra)}/mês</dd></div>
        </dl>
        {amigos.length > 0 && (
          <fieldset className="dividir70">
            <legend>Dividir com quem? {cabem > 1 ? `Cabem até ${cabem}.` : 'Cabe mais uma pessoa.'}</legend>
            {amigos.map(p => {
              const on = comQuem.includes(p.id);
              return <label key={p.id} className="marcar"><input type="checkbox" checked={on} disabled={!on && comQuem.length >= cabem} onChange={() => setComQuem(on ? comQuem.filter(x => x !== p.id) : [...comQuem, p.id])} /> Dividir com {p.nome}</label>;
            })}
          </fieldset>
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
      <Voltar67 rotulo="Voltar às ofertas" ir={voltar} />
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
      <Abas67 rotulo="No banco" atual={aba} aoMudar={setAba} itens={[{ id: 'guardar', rotulo: 'Guardar e investir' }, { id: 'emprestimo', rotulo: 'Empréstimo' }]} />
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

/* ---------------------------------------------------------- Loja de animais */

/**
 * A loja de animais e os criadouros autorizados: só o que se pode ter. Cada
 * bicho diz quanto vive, quanto custa por mês, quanto tempo pede e o que a
 * lei exige (silvestre nativo só com nota fiscal e marcação).
 */
