/**
 * REWORK 12 — VIDA → PATRIMÔNIO: o painel do que é seu, em partes.
 *
 *   Resumo     o que é disponível, investido, preso (imóveis, veículos, coleção, empresas), o que se deve, o líquido —
 *              e a diferença entre TER e PODER PAGAR AGORA; o que o patrimônio rende e custa por mês; a evolução.
 *   Imóveis    cada imóvel com o que vale, o que rende, quem administra, o que custa.
 *   Garagem    os veículos expostos (12.9: cartões com o desenho, a cena, filtros e ordem, raridade e história), os guardados longe.
 *   Coleção    as peças (raridade, procedência, o valor estimado), vender rápido ou em leilão, ceder ao museu.
 *   Empresas   as empresas suas (os números do último ano, quem toca, as decisões), abrir uma, comprar uma parte.
 *   Objetos    as coisas da vida (os usos).
 *
 * As partes ficam todas no documento (escondidas por classe, como as abas da ficha): trocar de parte não refaz a
 * tela. Nada aqui calcula regra: os números e os bloqueios são os do motor.
 */

import { Seguir67 } from '../v67/Seguir67';
import { Abas67, Dentro67 } from '../v67/Abas67';
import { NavTime34, type ItemNav34 } from '../v34/esporte/NavTime34';
import { useState, type ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Colecionavel, Empresa, TipoEmpresa, Veiculo, Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { municipio } from '../../motor/dados/lugares';
import { guardadoLonge, nomeComCor, ondeEsta, custoDeTrazer } from '../../motor/sistemas/veiculos';
import { aluguelDeMercado } from '../../motor/sistemas/imoveis';
import { colecoesDaVida, temAdega, colecao, custoDoServico, estimativaDeVenda, lojaDeColecaoNaCidade, ofertasDeColecao, PROCEDENCIA_EM_PALAVRAS, propostasDeColecionadores, ROTULO_SERVICO, valorDaColecao, custoDaColecao, type OfertaDeColecao, type ServicoDeColecao } from '../../motor/sistemas/colecao';
import { NOME_GRAU, ORDEM_DO_GRAU } from '../../motor/dados/colecao128';
import { LOJAS_DE_COLECAO, NOME_CATEGORIA_COLECAO, NOME_RARIDADE, pecaDeColecao, type LojaDeColecao } from '../../motor/dados/colecionaveis';
import type { CategoriaColecao } from '../../motor/tipos';
import { itemEstilo } from '../../motor/dados/estilo';
import { PainelDoRamo, VisaoGeralDasEmpresas } from './NegocioDoRamo';
import { custoDaDecisao, empresasAtivas, leituraDoGestor, ofertasDeParticipacao, planoDeAbertura, quemToca, valorDaParte, valorDeVendaDaParte, type DecisaoEmpresa } from '../../motor/sistemas/empresas';
import { NOME_PRECO_EMPRESA, TIPOS_DE_EMPRESA, tipoDeEmpresa } from '../../motor/dados/empresas';
import { setorGrande } from '../../motor/dados/empresas129';
import { lojaNaCidade } from '../../motor/sistemas/mercado';
import { leituraDoNegocio, negocioAberto, valorDoNegocio } from '../../motor/sistemas/negocio';
import { contaDaPonte55 } from '../../motor/v55/ponte/ponte55';
import { BotaoAcao, Secao, Subnav, type ItemDeSubnav } from '../comum';
import { consumirAbaEmpresas } from '../v31/destinoPatrimonio';
import '../v32/esporte/esporte32.css';
import { dinheiroCheio, dinheiroCurto } from '../leituraMaterial';
import { evolucaoPatrimonial, painelPatrimonial } from '../leituraPatrimonio';
import { BensDoTipo, OQueTem } from './Casa';
import { Pertences } from './Pertences';
import { Evolucao } from './material/Desenhos';
import { ImportadoraDeVinhos } from './material/Vinhos';
import type { QualLugar } from './material/Lugares';
import '../patrimonio.css';
import { sobDemanda } from '../util/sobDemanda';

/** REWORK 12.4: a personalização mora num pacote à parte (carrega quando a tela aparece). */
const OrganizarObjetos = sobDemanda(() => import('./Personalizar').then(m => m.OrganizarObjetos));
// VIDA 12.9: a garagem à vista (os cartões com desenho, a cena, a organização) — sob demanda, como a personalização.
const GaragemVisual = sobDemanda(() => import('./Garagem129').then(m => m.GaragemVisual));
/** VIDA 12.9: a gestão ativa, o fundar/comprar das grandes e o raio-x financeiro (pacote à parte). */
// VIDA 43: o ano da empresa (os marcos, a gente, a escada) para quem manda nela.
const Empresa43 = sobDemanda(() => import('../v43/Empresa43').then(m => m.Empresa43));
// VIDA 66: os caminhões e os ônibus na garagem.
const GaragemDePesados66 = sobDemanda(() => import('../v66/Pesados66').then(m => m.GaragemDePesados66));
const PainelDaEmpresa129 = sobDemanda(() => import('./Empresas129').then(m => m.PainelDaEmpresa129));
const FundarOuAdquirir129 = sobDemanda(() => import('./Empresas129').then(m => m.FundarOuAdquirir129));
// VIDA 34: o esporte do dono numa central (os times em cartões; o clube, os times de quadra, a org de e-sports e a
// fundação abrem um de cada vez) — pacote à parte.
const CentralEsporte34 = sobDemanda(() => import('../v34/esporte/CentralEsporte34').then(m => m.default));
const RaioX129 = sobDemanda(() => import('./Empresas129').then(m => m.RaioX129));

import { pesados57 } from '../../motor/v57/estrada/estrada57';
export type PartePatrimonio = 'resumo' | 'imoveis' | 'garagem' | 'colecao' | 'empresas' | 'objetos';

interface Props { vida: Vida; agir: (a: Acao) => boolean; abrir: (l: QualLugar) => void }

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** REWORK 12.2: a parte aberta pode vir de fora (o atalho "Ver no patrimônio" depois de uma compra). */
export function Patrimonio({ vida, agir, abrir, parte: parteDeFora, irParte }: Props & { parte?: PartePatrimonio; irParte?: (p: PartePatrimonio) => void }) {
  const [parteLocal, setParteLocal] = useState<PartePatrimonio>('resumo');
  const parte = parteDeFora ?? parteLocal;
  const setParte = (p: PartePatrimonio) => { setParteLocal(p); irParte?.(p); };
  const i = idade(vida);
  if (i < 12) return <Pertences vida={vida} agir={agir} abrir={abrir} semVeiculos={false} />;
  const f = vida.financas;
  const itens: ItemDeSubnav<PartePatrimonio>[] = [
    { id: 'resumo', rotulo: 'Resumo', oque: 'O que tem, o que deve, o que dá para usar agora' },
    { id: 'imoveis', rotulo: 'Imóveis', conta: f.bens.filter(b => b.tipo === 'imovel').length },
    { id: 'garagem', rotulo: 'Garagem', conta: f.bens.filter(b => b.tipo === 'veiculo').length + pesados57(vida).length },
    { id: 'colecao', rotulo: 'Coleção', conta: colecao(vida).length },
    { id: 'empresas', rotulo: 'Empresas', conta: empresasAtivas(vida).length },
    { id: 'objetos', rotulo: 'Objetos', conta: (f.coisas ?? []).length + (vida.eu.estilo?.itens.length ?? 0) }
  ];
  const painel = (id: PartePatrimonio, filho: ReactNode) => (
    <div key={id} role="tabpanel" id={parte === id ? 'patrimonio-painel' : undefined} aria-labelledby={`patrimonio-aba-${id}`} className={`pat-parte${parte === id ? '' : ' pat-parte--oculta'}`}><Dentro67>{filho}</Dentro67></div>
  );
  return (
    <div className="patrimonio pat">
      <Subnav rotulo="Partes do patrimônio" itens={itens} atual={parte} aoMudar={setParte} prefixo="patrimonio" classe="pat-subnav" />
      {painel('resumo', <><PainelDoPatrimonio vida={vida} /><OQueTem vida={vida} agir={agir} abrir={abrir} semBens /></>)}
      {painel('imoveis', <Imoveis vida={vida} agir={agir} abrir={abrir} />)}
      {painel('garagem', <Garagem vida={vida} agir={agir} abrir={abrir} />)}
      {painel('colecao', <Colecao vida={vida} agir={agir} abrir={abrir} />)}
      {painel('empresas', <Empresas vida={vida} agir={agir} />)}
      {painel('objetos', <Objetos vida={vida} agir={agir} abrir={abrir} irColecao={() => setParte('colecao')} />)}
      <Seguir67 itens={itens} atual={parte} aoMudar={setParte} />
    </div>
  );
}

/* ------------------------------------------------------------------ Resumo */

function PainelDoPatrimonio({ vida }: { vida: Vida }) {
  const p = painelPatrimonial(vida);
  const evo = evolucaoPatrimonial(vida);
  const linhas: [string, number, string][] = [
    ['Disponível na conta', p.disponivel, 'conta'], ['Investido', p.investido, 'aplicacoes'], ['Imóveis', p.imoveis, 'imoveis'], ['Veículos', p.veiculos, 'veiculos'],
    ['Coleção', p.colecao, 'colecao'], ['Empresas (a sua parte)', p.empresas, 'empresas'], ['Caixa do negócio', p.negocio, 'negocio']
  ];
  const receita = p.receitas.reduce((s, x) => s + x.valor, 0);
  const despesa = p.despesas.reduce((s, x) => s + x.valor, 0);
  return (
    <Secao titulo="O patrimônio, por partes">
      <dl className="pat-numeros">
        {linhas.filter(x => x[1] > 0).map(([r, x, id]) => <div key={id} className={`pat-numeros__item pat-numeros__item--${id}`}><dt>{r}</dt><dd>{dinheiroCurto(x)}</dd></div>)}
        <div className="pat-numeros__item pat-numeros__item--deve"><dt>Dívidas</dt><dd>{p.dividas > 0 ? `− ${dinheiroCurto(p.dividas)}` : 'nenhuma'}</dd></div>
        <div className="pat-numeros__item pat-numeros__item--liquido"><dt>Patrimônio líquido</dt><dd>{dinheiroCheio(p.liquido)}</dd></div>
      </dl>
      <RaioX129 vida={vida} semTotais />
      <div className="pat-liquidez">
        <p className="rotulo-pequeno">Ter não é poder pagar agora</p>
        <p><strong>{dinheiroCurto(p.liquidez)}</strong> dá para usar em semanas (conta, reserva, renda fixa). {p.frase}</p>
      </div>
      {(p.receitas.length > 0 || p.despesas.length > 0) && (
        <div className="pat-recorrente">
          <div>
            <p className="rotulo-pequeno">O patrimônio põe na conta · {dinheiroCurto(receita)}/mês</p>
            {p.receitas.length ? <ul>{p.receitas.map(x => <li key={x.rotulo}><span>{x.rotulo}</span><strong>{dinheiroCurto(x.valor)}</strong></li>)}</ul> : <p className="nota">Nada rende em dinheiro todo mês.</p>}
          </div>
          <div>
            <p className="rotulo-pequeno">O patrimônio custa · {dinheiroCurto(despesa)}/mês</p>
            {p.despesas.length ? <ul>{p.despesas.map((x, k) => <li key={`${x.rotulo}-${k}`}><span>{x.rotulo}</span><strong>{dinheiroCurto(x.valor)}</strong></li>)}</ul> : <p className="nota">Nada que custe por mês.</p>}
          </div>
        </div>
      )}
      {evo.length >= 3 && (
        <div className="pat-evolucao">
          <p className="rotulo-pequeno">Patrimônio líquido, ano a ano (desde {evo[0].ano})</p>
          <Evolucao valores={evo.map(x => x.liquido)} rotulo={`Patrimônio líquido de ${evo[0].ano} a ${evo[evo.length - 1].ano}: de ${dinheiroCurto(evo[0].liquido)} para ${dinheiroCurto(evo[evo.length - 1].liquido)}.`} />
          <details className="detalhes"><summary>Os números de cada ano</summary>
            <table className="pat-tabela"><thead><tr><th scope="col">Ano</th><th scope="col">Líquido</th></tr></thead>
              <tbody>{evo.slice(-12).reverse().map(x => <tr key={x.ano}><th scope="row">{x.ano}</th><td>{dinheiroCurto(x.liquido)}</td></tr>)}</tbody></table>
          </details>
        </div>
      )}
    </Secao>
  );
}

/* ------------------------------------------------------------------ Objetos */

/**
 * REWORK 12.2 · PAT-12.2-01 — "comprei um relógio e a aba Objetos ficou vazia": o que se compra na ótica, nas roupas e
 * na relojoaria/joalheria (o que se USA no corpo) ficava em `eu.estilo` e não aparecia aqui. Agora aparece, com o
 * usar e o guardar; as coisas da vida continuam embaixo; e, quando não há nada, a tela diz onde mora cada tipo de bem.
 */
function Objetos({ vida, agir, abrir, irColecao }: Props & { irColecao: () => void }) {
  const usados = vida.eu.estilo?.itens ?? [];
  const coisas = vida.financas.coisas ?? [];
  const pecas = colecao(vida).length;
  // REWORK 12.4: dois modos, nunca os dois juntos — USAR (o de sempre: os usos de cada coisa) e ORGANIZAR (o inventário
  // com busca, filtros e o lugar de cada objeto: guardar, emprestar, dar, a história).
  const [modo, setModo] = useState<'usar' | 'organizar'>('usar');
  const total = usados.length + coisas.length + pecas;
  if (modo === 'organizar') return (
    <>
      <ModoDosObjetos modo={modo} setModo={setModo} total={total} />
      <OrganizarObjetos vida={vida} agir={agir} />
    </>
  );
  return (
    <>
      {total > 0 && idade(vida) >= 12 && <ModoDosObjetos modo={modo} setModo={setModo} total={total} />}
      {usados.length > 0 && (
        <Secao titulo="O que você usa: roupas, óculos, relógios, joias">
          <ul className="pat-usados">
            {usados.map(x => {
              const it = itemEstilo(x.itemId);
              if (!it) return null;
              return (
                <li key={x.id} className="pat-usado">
                  <span><strong>{it.nome}</strong>{it.luxo ? <span className="etiqueta-luxo">luxo</span> : null}<span className="nota"> · {x.usando ? 'em uso' : 'guardado'} · desde {anoDe(x.t)} · pagou {dinheiroCurto(x.preco)}</span></span>
                  <BotaoAcao vida={vida} acao={{ tipo: 'usar_item', itemId: x.itemId, id: x.id, usar: !x.usando }} agir={agir} variante="discreto">{x.usando ? 'Guardar' : 'Usar'}</BotaoAcao>
                </li>
              );
            })}
          </ul>
          <p className="nota">É de usar, não de investir: na revenda, roupa e acessório valem pouco. Um relógio de coleção (com caixa, papéis e mercado de revenda) mora em Coleção.</p>
        </Secao>
      )}
      {(coisas.length > 0 || !usados.length) && <Pertences vida={vida} agir={agir} abrir={abrir} semVeiculos />}
      {pecas > 0 && <p className="nota pat-onde">As peças de coleção ({pecas}) ficam em <button type="button" className="link" onClick={irColecao}>Coleção →</button></p>}
      {!usados.length && !coisas.length && <p className="nota pat-onde">Onde fica cada coisa: o que se usa no corpo e as coisas da vida, aqui; relógios, joias, arte e antiguidades de coleção, em Coleção; carros e motos, em Garagem; casas, em Imóveis; negócios, em Empresas.</p>}
    </>
  );
}

function ModoDosObjetos({ modo, setModo, total }: { modo: 'usar' | 'organizar'; setModo: (m: 'usar' | 'organizar') => void; total: number }) {
  return (
    <div className="escolha pat-modo" role="radiogroup" aria-label="Ver os objetos para">
      <button type="button" role="radio" aria-checked={modo === 'usar'} className={`escolha__item${modo === 'usar' ? ' escolha__item--ativo' : ''}`} onClick={() => setModo('usar')}>Usar</button>
      <button type="button" role="radio" aria-checked={modo === 'organizar'} className={`escolha__item${modo === 'organizar' ? ' escolha__item--ativo' : ''}`} onClick={() => setModo('organizar')}>Organizar ({total})</button>
    </div>
  );
}

/* ------------------------------------------------------------------ Imóveis */

function Imoveis({ vida, agir, abrir }: Props) {
  const imoveis = vida.financas.bens.filter(b => b.tipo === 'imovel');
  return (
    <Secao titulo={imoveis.length === 1 ? 'Seu imóvel' : 'Seus imóveis'} extra={idade(vida) >= 18 ? <button type="button" className="botao botao--secundario" onClick={() => abrir('comprar')}>Ver imóveis à venda</button> : undefined}>
      {!imoveis.length && <p className="nota">Nenhum imóvel no seu nome. Comprar prende dinheiro e traz manutenção; alugado, rende — sem garantia de inquilino.</p>}
      {imoveis.length > 0 && (
        <ul className="pat-contas-imoveis">
          {imoveis.map(b => b.tipo === 'imovel' && (
            <li key={b.id}>
              <strong>{cap(b.nome)}{b.bairro ? ` ${b.bairro}` : ''}</strong>
              <span>{b.id === vida.moradia.imovelId ? 'Onde você mora.' : b.alugadoPor ? `${b.calote ? 'Inquilino sem pagar' : `Alugado: ${dinheiroCurto(b.alugadoPor)}/mês`} · ${(b.administracao ?? 'imobiliaria') === 'imobiliaria' ? 'com imobiliária' : 'você administra'} · rende ${(b.alugadoPor * 12 / Math.max(1, b.valor) * 100).toFixed(1).replace('.', ',')}% ao ano (bruto)` : `Vazio: alugado, renderia uns ${dinheiroCurto(Math.round(aluguelDeMercado(vida, b) / 10) * 10)}/mês.`}</span>
              {b.id !== vida.moradia.imovelId && <BotaoAcao vida={vida} acao={{ tipo: 'imovel', bemId: b.id, oque: 'administrar' }} agir={agir} variante="discreto" ocultarBloqueado>{(b.administracao ?? 'imobiliaria') === 'imobiliaria' ? 'Administrar sem imobiliária' : 'Passar para uma imobiliária'}</BotaoAcao>}
            </li>
          ))}
        </ul>
      )}
      <BensDoTipo vida={vida} agir={agir} tipo="imovel" />
    </Secao>
  );
}

/* ------------------------------------------------------------------ Garagem */

function Garagem({ vida, agir, abrir }: Props) {
  const lista = vida.financas.bens.filter((b): b is Veiculo => b.tipo === 'veiculo');
  const lojas = (['concessionaria', 'usados', 'motos', 'colecionador', 'nautica', 'aeroclube'] as const).filter(l => lojaNaCidade(vida.moradia.municipioId, l));
  const nomeLoja = { concessionaria: 'Concessionária', usados: 'Usados', motos: 'Motos e bicicletas', colecionador: 'Garagem de colecionador', nautica: 'Náutica', aeroclube: 'Aeroclube' } as const;
  return (
    <Secao titulo="Garagem">
      {/* VIDA 18: o showroom vazio — as vagas pintadas no chão, esperando (e as lojas logo abaixo). */}
      {!lista.length && !pesados57(vida).length && <div className="gar161-vazia">
        <svg viewBox="0 0 240 70" width="240" height="70" aria-hidden className="gar18__vazia-svg"><path d="M10 62 H230" stroke="rgba(255,255,255,.25)" strokeWidth="2" />{[0, 1, 2].map(k => <g key={k}><path d={`M${30 + k * 66} 62 L${42 + k * 66} 30 M${90 + k * 66} 62 L${78 + k * 66} 30`} stroke="rgba(255,255,255,.35)" strokeWidth="2" /><text x={60 + k * 66} y="54" textAnchor="middle" fill="rgba(255,255,255,.35)" fontSize="10" fontFamily="sans-serif">{k + 1}</text></g>)}<ellipse cx="120" cy="12" rx="80" ry="6" fill="rgba(255,240,200,.18)" /></svg>
        <p>A garagem está vazia.<span>Carro dá mobilidade — e imposto, seguro, combustível e oficina. As lojas da cidade estão logo abaixo.</span></p>
      </div>}
      {lista.length > 0 && <GaragemVisual vida={vida} agir={agir} />}
      {/* VIDA 66: o caminhão e o ônibus também são da garagem (antes, só apareciam em Trabalho). */}
      {pesados57(vida).length > 0 && <GaragemDePesados66 vida={vida} agir={agir} />}
      {lista.filter(b => guardadoLonge(vida, b)).map(b => {
        const t = custoDeTrazer(vida, b);
        return (
          <div key={b.id} className="pat-guardado">
            <p><strong>{cap(nomeComCor(b))}</strong> está guardad{b.modeloId.startsWith('moto') ? 'a' : 'o'} em {municipio(ondeEsta(vida, b)).nome}: não leva ninguém a lugar nenhum, segue pagando a guarda e perdendo valor devagar.</p>
            {t.bloqueio ? <p className="nota">{t.bloqueio} Dá para vender de longe.</p> : <p className="nota">Trazer custa uns {dinheiroCurto(t.custo)}{t.internacional ? ' (frete, documentos e o imposto de importação daqui)' : ''}.</p>}
            <p className="nota">Para trazer ou vender, escolha {b.modeloId.startsWith('moto') ? 'a' : 'o'} na vitrine acima.</p>
          </div>
        );
      })}
      {/* VIDA 53: o que se faz com cada veículo mora na vitrine (o escolhido em destaque); antes, os mesmos veículos
          apareciam de novo aqui embaixo, em cartões genéricos — e eram esses que tinham os botões. */}
      {idade(vida) >= 16 && lojas.length > 0 && (
        <div className="pat-lojas" aria-label="Lojas de veículos da cidade">
          {lojas.map(l => <button key={l} type="button" className="botao botao--discreto" onClick={() => abrir(l)}>{nomeLoja[l]}</button>)}
          {idade(vida) >= 18 && <button type="button" className="botao botao--discreto" onClick={() => abrir('pesados')}>Caminhões e ônibus</button>}
        </div>
      )}
    </Secao>
  );
}

/* ------------------------------------------------------------------ Coleção */

const NOME_DA_LOJA = (l: LojaDeColecao) => LOJAS_DE_COLECAO[l].nome;

/**
 * 12.8 — as coleções organizadas: cada grupo (relógios, arte, vinhos, carros de coleção, peças numeradas, discos,
 * troféus) com a quantidade, o valor estimado, quantas estão à vista e onde, os graus de raridade (dos dados da peça) e o
 * móvel que as expõe. Os troféus não se compram nem se vendem: aparecem aqui como parte do que se guarda.
 */
function SuasColecoes({ vida }: { vida: Vida }) {
  const cs = colecoesDaVida(vida);
  if (!cs.length) return null;
  return (
    <div className="pat-colecoes" aria-label="Suas coleções">
      <p className="rotulo-pequeno">Suas coleções</p>
      <ul className="pat-colecoes__lista">
        {cs.map(c => (
          <li key={c.id} className="pat-colecoes__grupo" data-colecao={c.id}>
            <details className="detalhes">
              <summary><strong>{c.nome}</strong> <span className="nota">· {c.itens.length} {c.itens.length === 1 ? 'peça' : 'peças'}{c.valor ? ` · uns ${dinheiroCurto(c.valor)}` : ''}{c.expostas ? ` · ${c.expostas} à vista` : ''}{c.expositor ? ` · ${c.expositor}` : ''}</span></summary>
              <p className="nota">{ORDEM_DO_GRAU.filter(g => c.graus[g]).reverse().map(g => `${NOME_GRAU[g]}: ${c.graus[g]}`).join(' · ')}</p>
              <ul className="pat-colecoes__itens">
                {c.itens.slice(0, 30).map(x => <li key={x.id}><span className={`pat-grau pat-grau--${x.grau}`}>{NOME_GRAU[x.grau]}</span> {cap(x.nome)}{x.valor ? ` — ${dinheiroCurto(x.valor)}` : ''} <span className="nota">({x.onde}{x.procedencia ? `; ${x.procedencia}` : ''}{(c.id === 'carros' || c.id === 'motos') && x.detalhe ? `; ${x.detalhe}` : ''})</span></li>)}
              </ul>
              {c.id === 'vinho' && !temAdega(vida) && <p className="nota">Sem adega em casa, o vinho de guarda envelhece mal: perde valor todo ano.</p>}
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Colecao({ vida, agir, abrir }: Props) {
  const lista = colecao(vida);
  const total = valorDaColecao(vida);
  const pago = lista.reduce((s, c) => s + c.precoPago, 0);
  const seguro = custoDaColecao(vida);
  const lojas = (Object.keys(LOJAS_DE_COLECAO) as LojaDeColecao[]).filter(l => lojaDeColecaoNaCidade(vida.moradia.municipioId, l));
  const museus = empresasAtivas(vida).filter(e => e.acervo && e.papel !== 'investidor');
  return (
    <Secao titulo="Coleção">
      {lista.length ? (
        <p className="nota">{lista.length} {lista.length === 1 ? 'peça' : 'peças'}, uns <strong>{dinheiroCurto(total)}</strong> no mercado hoje (pagou {dinheiroCurto(pago)}). O valor é estimado: só a venda diz o número de verdade.{seguro ? ` Seguro e guarda: ${dinheiroCurto(seguro)}/mês.` : ''}</p>
      ) : <p className="nota">Nenhuma peça. Relógio, joia, arte, antiguidade, memorabilia, vinho: a margem da loja fica na compra, e a revenda depende de quem quiser.</p>}
      <SuasColecoes vida={vida} />
      {propostasDeColecionadores(vida).length > 0 && (
        <div className="pat-propostas">
          <p className="rotulo-pequeno">Propostas de compra deste ano</p>
          <ul className="ofertas">
            {propostasDeColecionadores(vida).map(p => (
              <li key={p.id} className="oferta oferta--estilo">
                <span className="oferta__texto"><strong>{cap(p.quem)} quer {p.nome}</strong><span className="nota">Sem comissão de casa; a proposta vale só este ano.</span></span>
                <span className="oferta__preco">{dinheiroCurto(p.valor)}</span>
                <span className="oferta__comprar grupo-acoes grupo-acoes--linha">
                  <BotaoAcao vida={vida} acao={{ tipo: 'colecao_proposta', propostaId: p.id, aceitar: true }} agir={agir} variante="secundario">Aceitar</BotaoAcao>
                  <BotaoAcao vida={vida} acao={{ tipo: 'colecao_proposta', propostaId: p.id, aceitar: false }} agir={agir} variante="discreto">Recusar</BotaoAcao>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {lista.length > 0 && <ul className="pat-pecas">{lista.map(c => <Peca key={c.id} vida={vida} agir={agir} c={c} museus={museus} />)}</ul>}
      {idade(vida) >= 18 && (
        <div className="pat-lojas" aria-label="Onde se compram peças">
          {lojas.map(l => <button key={l} type="button" className="botao botao--discreto" onClick={() => abrir(l)}>{NOME_DA_LOJA(l)}</button>)}
        </div>
      )}
    </Secao>
  );
}

function Peca({ vida, agir, c, museus }: { vida: Vida; agir: (a: Acao) => boolean; c: Colecionavel; museus: Empresa[] }) {
  const [vender, setVender] = useState(false);
  const ganho = c.valor - c.precoPago;
  return (
    <li className={`pat-peca pat-peca--${c.categoria}`}>
      <div className="pat-peca__cabeca">
        <strong>{cap(c.nome)}</strong>
        <span className="pat-peca__meta">{NOME_CATEGORIA_COLECAO[c.categoria].um} · {NOME_RARIDADE[c.raridade]} · {PROCEDENCIA_EM_PALAVRAS[c.procedencia]}{c.certificado ? '' : ' (sem certificado)'}</span>
        <span className="pat-peca__meta">{[pecaDeColecao(c.pecaId)?.fabricante, pecaDeColecao(c.pecaId)?.periodo, pecaDeColecao(c.pecaId)?.material].filter(Boolean).join(' · ')}{c.autenticidade ? ` · autenticidade ${c.autenticidade === 'verificada' ? 'verificada' : c.autenticidade === 'presumida' ? 'presumida (a palavra de quem vendeu)' : 'duvidosa'}` : ''}{c.avaliada !== undefined ? ` · avaliada em ${anoDe(c.avaliada)}` : ''}</span>
      </div>
      <dl className="objeto__numeros">
        <div><dt>Vale (estimado)</dt><dd>{dinheiroCurto(c.valor)}</dd></div>
        {c.precoPago > 0 && <div><dt>{ganho >= 0 ? 'Acima do pago' : 'Abaixo do pago'}</dt><dd className={ganho >= 0 ? 'ganho' : 'perda'}>{dinheiroCurto(Math.abs(ganho))}</dd></div>}
        <div><dt>Estado</dt><dd>{c.estado >= 85 ? 'impecável' : c.estado >= 65 ? 'bom' : c.estado >= 45 ? 'marcado pelo tempo' : 'precisando de restauro'}</dd></div>
      </dl>
      {c.afeto && <p className="nota">Importa por outra razão: {c.afeto}.</p>}
      {c.emprestadaA && <p className="nota">Em exposição no museu (continua sua).</p>}
      {c.emprestadaFora && <p className="nota">Emprestada a {c.emprestadaFora.instituicao} até {anoDe(c.emprestadaFora.ate)}.</p>}
      {(c.historia ?? []).length > 1 && <details className="detalhes"><summary>A história da peça</summary><ul className="pat-historia">{(c.historia ?? []).map((h, k) => <li key={k}><span className="nota">{anoDe(h.t)}</span> {h.texto}</li>)}</ul></details>}
      <div className="grupo-acoes grupo-acoes--linha pat-servicos">
        {(['avaliar', 'autenticar', 'restaurar', 'emprestar'] as ServicoDeColecao[]).map(sv => <BotaoAcao key={sv} vida={vida} acao={{ tipo: 'colecao_servico', pecaId: c.id, servico: sv }} agir={agir} variante="discreto" ocultarBloqueado>{`${ROTULO_SERVICO[sv]}${custoDoServico(c, sv) > 0 ? ` (${dinheiroCurto(custoDoServico(c, sv))})` : ''}`}</BotaoAcao>)}
      </div>
      <div className="grupo-acoes grupo-acoes--linha">
        {museus.map(e => <BotaoAcao key={e.id} vida={vida} acao={{ tipo: 'colecao_ceder', pecaId: c.id, empresaId: e.id }} agir={agir} variante="discreto" ocultarBloqueado>Ceder ao {e.nome}</BotaoAcao>)}
        {!vender ? <button type="button" className="link link--discreto" onClick={() => setVender(true)}>Vender…</button> : (
          <div className="pat-confirmar" role="group" aria-label="Vender a peça">
            <p className="nota">Vender não se desfaz. {c.afeto ? 'E esta peça não é só dinheiro.' : ''}</p>
            <BotaoAcao vida={vida} acao={{ tipo: 'colecao_vender', pecaId: c.id, modo: 'rapido' }} agir={agir} variante="secundario">Para um comerciante (uns {dinheiroCurto(estimativaDeVenda(c, 'rapido'))}, na hora)</BotaoAcao>
            <BotaoAcao vida={vida} acao={{ tipo: 'colecao_vender', pecaId: c.id, modo: 'leilao' }} agir={agir} variante="secundario" ocultarBloqueado>Em leilão (uns {dinheiroCurto(estimativaDeVenda(c, 'leilao'))}, se aparecer comprador; a comissão já sai)</BotaoAcao>
            <button type="button" className="botao botao--discreto" onClick={() => setVender(false)}>Deixar como está</button>
          </div>
        )}
      </div>
    </li>
  );
}

/**
 * A loja de peças da cidade (aberta em Compras ou na Coleção): o que vende, o que se verifica em cada peça (quem fez,
 * quando, de quê, o estado, a autenticidade, a liquidez), o preço e o que vale depois de sair da loja. REWORK 12.2:
 * filtros (preço, categoria, raridade), a venda privada (sob consulta, para quem a casa reconhece) e o leilão especial.
 */
export function LojaDeColecaoDaCidade({ vida, agir, loja, aoComprar }: { vida: Vida; agir: (a: Acao) => boolean; loja: LojaDeColecao; aoComprar?: () => void }) {
  const todas = ofertasDeColecao(vida, loja);
  const l = LOJAS_DE_COLECAO[loja];
  const [faixa, setFaixa] = useState<'todas' | 'ate100' | 'ate1m' | 'acima'>('todas');
  const [cat, setCat] = useState<CategoriaColecao | 'todas'>('todas');
  const [rar, setRar] = useState<'todas' | 'comum' | 'rara'>('todas');
  const cats = [...new Set(todas.map(o => o.categoria))];
  const filtra = (o: OfertaDeColecao) => (faixa === 'todas' || (faixa === 'ate100' ? o.preco <= 100000 : faixa === 'ate1m' ? o.preco > 100000 && o.preco <= 1_000_000 : o.preco > 1_000_000)) && (cat === 'todas' || o.categoria === cat) && (rar === 'todas' || (rar === 'comum' ? o.raridade === 'comum' || o.raridade === 'incomum' : o.raridade === 'rara' || o.raridade === 'unica'));
  const vitrine = todas.filter(o => !o.canal).filter(filtra);
  const privadas = todas.filter(o => o.canal === 'privada').filter(filtra);
  const especiais = todas.filter(o => o.canal === 'especial').filter(filtra);
  const altas = (loja === 'relojoaria' || loja === 'joalheria' || loja === 'galeria' || loja === 'antiquario') && !todas.some(o => o.canal === 'privada');
  const agirEVer = (a: Acao) => { const ok = agir(a); if (ok) aoComprar?.(); return ok; };
  // 12.8.1: a importadora de vinhos tem a organização das outras lojas (estilos em botões, busca, preço, ordem).
  if (loja === 'vinhos' && todas.length) return <div className="loja-estilo pat-loja"><p className="nota">{l.frase}</p><ImportadoraDeVinhos vida={vida} agir={agirEVer} ofertas={todas.filter(o => o.canal !== 'especial')} /></div>;
  return (
    <div className="loja-estilo pat-loja">
      <p className="nota">{l.frase}</p>
      {todas.length > 3 && (
        <div className="pat-filtros" role="group" aria-label="Filtrar as peças">
          <label className="campo"><span className="campo__rotulo">Preço</span><select value={faixa} onChange={ev => setFaixa(ev.target.value as typeof faixa)}><option value="todas">Todos</option><option value="ate100">Até {dinheiroCurto(100000)}</option><option value="ate1m">{dinheiroCurto(100000)} a {dinheiroCurto(1_000_000)}</option><option value="acima">Acima de {dinheiroCurto(1_000_000)}</option></select></label>
          {cats.length > 1 && <label className="campo"><span className="campo__rotulo">Categoria</span><select value={cat} onChange={ev => setCat(ev.target.value as typeof cat)}><option value="todas">Todas</option>{cats.map(c => <option key={c} value={c}>{NOME_CATEGORIA_COLECAO[c].varios}</option>)}</select></label>}
          <label className="campo"><span className="campo__rotulo">Raridade</span><select value={rar} onChange={ev => setRar(ev.target.value as typeof rar)}><option value="todas">Todas</option><option value="comum">De série e pouco comuns</option><option value="rara">Raras e únicas</option></select></label>
        </div>
      )}
      {!todas.length && <p className="nota">{lojaDeColecaoNaCidade(vida.moradia.municipioId, loja) ? 'Nada à venda este ano.' : 'Não há uma destas na cidade: só nas metrópoles e capitais.'}</p>}
      {todas.length > 0 && !vitrine.length && !privadas.length && !especiais.length && <p className="nota">Nenhuma peça com esses filtros.</p>}
      <ListaDePecas vida={vida} agir={agirEVer} lista={vitrine} leilao={loja === 'leilao'} />
      {privadas.length > 0 && (
        <section className="pat-canal" aria-label="Sob consulta">
          <h3 className="subtitulo">Sob consulta · venda privada</h3>
          <p className="nota">A casa liga para quem pode comprar. Peças com histórico de donos, sem a margem da vitrine — e com o prêmio de quem vende.</p>
          <ListaDePecas vida={vida} agir={agirEVer} lista={privadas} />
        </section>
      )}
      {especiais.length > 0 && (
        <section className="pat-canal pat-canal--especial" aria-label="Leilão especial">
          <h3 className="subtitulo">O leilão especial da temporada</h3>
          <p className="nota">As peças históricas e únicas: uma de cada no mundo. Quem arremata entra na lista de donos — e ela não volta tão cedo.</p>
          <ListaDePecas vida={vida} agir={agirEVer} lista={especiais} leilao />
        </section>
      )}
      {altas && <p className="nota">As peças acima de alguns milhões não ficam na vitrine: a casa oferece sob consulta a clientes com patrimônio que ela reconheça.</p>}
    </div>
  );
}

function ListaDePecas({ vida, agir, lista, leilao }: { vida: Vida; agir: (a: Acao) => boolean; lista: OfertaDeColecao[]; leilao?: boolean }) {
  if (!lista.length) return null;
  return (
    <ul className="ofertas">
      {lista.map(o => (
        <li key={o.id} className="oferta oferta--estilo pat-oferta">
          <span className="oferta__texto">
            <strong>{cap(o.nome)}</strong>
            <span>{NOME_CATEGORIA_COLECAO[o.categoria].um} · {NOME_RARIDADE[o.raridade]} · {o.autenticidade === 'verificada' ? 'autenticidade verificada' : o.autenticidade === 'presumida' ? 'autenticidade presumida' : 'sem procedência'}</span>
            <span className="nota">{[o.fabricante, o.periodo, o.material].filter(Boolean).join(' · ')}{o.estado < 100 ? ` · estado ${o.estado >= 85 ? 'ótimo' : o.estado >= 70 ? 'bom' : 'marcado pelo tempo'}` : ' · nova'} · revenda {o.liquidez === 'alta' ? 'rápida' : o.liquidez === 'media' ? 'em semanas' : 'lenta (e com desconto, se tiver pressa)'}</span>
            {o.donos?.length ? <span className="nota">Antes: {o.donos.join(', depois ')}.</span> : null}
            <span className="nota">Depois de comprada, no mercado de revenda, deve valer uns {dinheiroCurto(o.valorEstimado)} — não é promessa.</span>
          </span>
          <span className="oferta__preco">{dinheiroCurto(o.preco)}{leilao ? <small>com a comissão</small> : null}</span>
          <span className="oferta__comprar"><BotaoAcao vida={vida} acao={{ tipo: 'colecao_comprar', ofertaId: o.id }} agir={agir} variante="secundario">{leilao ? 'Dar o lance' : 'Comprar'}</BotaoAcao></span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ Empresas */

type AbaEmpresas = 'minhas' | 'esporte' | 'abrir';

/**
 * VIDA 32 · Empresas em três abas: as suas (o painel de cada uma), o esporte (o clube de futebol, os times de quadra,
 * a organização de e-sports e a fundação de um time) e abrir ou comprar (empresa nova, empresa grande, participações).
 */
function Empresas({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const lista = empresasAtivas(vida);
  const adulto = idade(vida) >= 18;
  const temEsporte = !!vida.clube20 || !!vida.orgEsports31 || (vida.equipes32?.length ?? 0) > 0;
  const [aba, setAba] = useState<AbaEmpresas>(() => consumirAbaEmpresas() ?? (lista.length || negocioAberto(vida) ? 'minhas' : temEsporte ? 'esporte' : adulto ? 'abrir' : 'minhas'));
  const ofertas = ofertasDeParticipacao(vida);
  const abas: { id: AbaEmpresas; rotulo: string; n?: number }[] = [
    { id: 'minhas', rotulo: 'Minhas empresas', n: lista.length + (negocioAberto(vida) ? 1 : 0) },
    ...(adulto || temEsporte ? [{ id: 'esporte' as const, rotulo: 'Esporte', n: (vida.clube20 ? 1 : 0) + (vida.orgEsports31 ? 1 : 0) + (vida.equipes32?.length ?? 0) }] : []),
    ...(adulto ? [{ id: 'abrir' as const, rotulo: 'Abrir ou comprar' }] : [])
  ];
  return (
    <Secao titulo="Empresas">
      <Abas67 nivel={3} rotulo="Empresas" itens={abas.map(t => ({ id: t.id, rotulo: t.rotulo, conta: t.n }))} atual={aba} aoMudar={setAba} />
      {aba === 'minhas' && (
        <>
          <p className="nota">Empresa sua não é salário: o caixa é dela; o lucro só vira seu quando é distribuído. Dá para ter uma sem largar a profissão — com alguém contratado tocando, ou tocando você mesm{vida.eu.genero === 'feminino' ? 'a' : 'o'} (algumas noites e os sábados).</p>
          <VisaoGeralDasEmpresas vida={vida} />
          {lista.map(e => <CartaoEmpresa key={e.id} vida={vida} agir={agir} e={e} />)}
          <NegocioProprio55 vida={vida} agir={agir} />
          {!lista.length && !negocioAberto(vida) && <p className="vazio">Nenhuma empresa ainda.{adulto ? ' Em “Abrir ou comprar” dá para começar uma — ou comprar a parte de alguém.' : ''}</p>}
        </>
      )}
      {aba === 'esporte' && (
        <CentralEsporte34 vida={vida} agir={agir} />
      )}
      {aba === 'abrir' && adulto && (
        <>
          <AbrirOuComprar vida={vida} agir={agir} />
          {ofertas.length > 0 && (
            <div className="pat-participacoes">
              <h3 className="subtitulo">Participações à venda na cidade</h3>
              <p className="nota">Uma parte de uma empresa que outros tocam: você recebe o que eles distribuírem — e não manda em nada. Os números são os dos últimos três anos; os próximos, ninguém sabe.</p>
              <ul className="ofertas">
                {ofertas.map(o => (
                  <li key={o.id} className="oferta oferta--estilo">
                    <span className="oferta__texto">
                      <strong>{Math.round(o.parte * 100)}% de {o.nome} ({tipoDeEmpresa(o.tipo).rotulo.toLowerCase()})</strong>
                      <span>Resultado dos últimos anos: {o.historico.map(x => dinheiroCurto(x)).join(', ')}. A empresa toda vale uns {dinheiroCurto(o.avaliacao)}.</span>
                    </span>
                    <span className="oferta__preco">{dinheiroCurto(o.preco)}</span>
                    <span className="oferta__comprar"><BotaoAcao vida={vida} acao={{ tipo: 'participacao', ofertaId: o.id }} agir={agir} variante="secundario">Comprar a parte</BotaoAcao></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </Secao>
  );
}

/** Abrir uma empresa (de balcão) ou fundar/comprar uma grande: duas portas lado a lado. */
function AbrirOuComprar({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [qual, setQual] = useState<'pequena' | 'grande' | undefined>();
  return (
    <div className="pat-abrir">
      <div className="esp32__fichas" role="group" aria-label="Que empresa">
        <button type="button" className="vitrine32__ficha" aria-pressed={qual === 'pequena'} onClick={() => setQual(q => (q === 'pequena' ? undefined : 'pequena'))}>Abrir uma empresa</button>
        <button type="button" className="vitrine32__ficha" aria-pressed={qual === 'grande'} onClick={() => setQual(q => (q === 'grande' ? undefined : 'grande'))}>Fundar ou comprar uma empresa grande</button>
      </div>
      {!qual && <p className="nota">Uma empresa de balcão (padaria, oficina, loja, consultório…) começa pequena e você pode tocar junto com a profissão. Uma grande (indústria, rede, banco…) pede capital e equipe — fundar do zero ou comprar uma que existe.</p>}
      {qual === 'pequena' && <AbrirEmpresa vida={vida} agir={agir} />}
      {qual === 'grande' && <FundarOuAdquirir129 vida={vida} agir={agir} />}
    </div>
  );
}

const ESTADO_EMPRESA: Record<Empresa['estado'], string> = { abrindo: 'em obra', operando: 'funcionando', em_crise: 'no vermelho', interditada: 'interditada', encerrada: 'encerrada' };

type AbaEmp49 = 'resumo' | 'ano' | 'dentro' | 'decidir' | 'gente' | 'historia';

/**
 * Uma empresa. VIDA 49: tudo num cartão só, com abas (a mesma barra dos times): o resumo, o ano (os marcos), o negócio por
 * dentro, as decisões, a gestão e a diretoria, os números e a história — antes eram quatro blocos recolhidos, um painel que
 * abria e fechava, e decisões espalhadas entre eles.
 */
/** VIDA 55 · sugestão 15: o negócio próprio também é patrimônio, e pode virar empresa. */
function NegocioProprio55({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const n = negocioAberto(vida);
  if (!n) return null;
  const c = contaDaPonte55(vida), l = leituraDoNegocio(vida, n);
  return (
    <article className="cartao" data-negocio55>
      <h3 className="subtitulo">{n.nome.charAt(0).toUpperCase() + n.nome.slice(1)}</h3>
      <p>O seu negócio próprio, desde {anoDe(n.tInicio)}. {l.palavra.charAt(0).toUpperCase() + l.palavra.slice(1)}. A sua parte vale perto de {dinheiroCurto(valorDoNegocio(vida, n))}. O dia a dia dele fica em Carreira, Trabalho.</p>
      {c && (
        <>
          <p className="nota">Como empresa, ele ganha equipe, unidades e gestor, e deixa de ser o seu emprego. A empresa pede {dinheiroCurto(c.pede)}; o negócio entra com {dinheiroCurto(Math.min(c.vale, c.pede))}{c.falta ? ` e você completa ${dinheiroCurto(c.falta)}` : ''}.</p>
          <BotaoAcao vida={vida} agir={agir} variante="secundario" acao={{ tipo: 'personalizar', op: { o: 'ponte55', acao: 'virar_empresa' } }}>Transformar em empresa</BotaoAcao>
        </>
      )}
    </article>
  );
}

function CartaoEmpresa({ vida, agir, e }: { vida: Vida; agir: (a: Acao) => boolean; e: Empresa }) {
  const t = tipoDeEmpresa(e.tipo);
  // VIDA 12.9: as empresas grandes (`e.corp`) mostram o painel de gestão no lugar dos números de balcão.
  const g = setorGrande(e.tipo);
  const u = e.ultimo;
  const [saida, setSaida] = useState(false);
  const [aba, setAba] = useState<AbaEmp49>('resumo');
  const fem = vida.eu.genero === 'feminino';
  const decidir = (d: DecisaoEmpresa, rotulo: string, variante: 'secundario' | 'discreto' = 'discreto') => <BotaoAcao key={d} vida={vida} acao={{ tipo: 'empresa', empresaId: e.id, decisao: d }} agir={agir} variante={variante} ocultarBloqueado>{rotulo}</BotaoAcao>;
  const custo = (d: DecisaoEmpresa) => dinheiroCurto(custoDaDecisao(vida, e, d));
  const manda = e.papel !== 'investidor' && e.estado !== 'encerrada';
  const temAno = e.papel !== 'investidor' && (e.estado === 'operando' || e.estado === 'em_crise' || e.estado === 'interditada');
  const temDentro = !!e.setor && !g;
  const itens: ItemNav34<AbaEmp49>[] = [
    { id: 'resumo', rotulo: 'Resumo', grupo: 'Visão geral' },
    ...(temAno ? [{ id: 'ano' as const, rotulo: 'O ano', grupo: 'Visão geral' }] : []),
    ...(temDentro ? [{ id: 'dentro' as const, rotulo: 'Por dentro', grupo: 'Visão geral' }] : []),
    ...(manda ? [{ id: 'decidir' as const, rotulo: 'Decidir', grupo: 'Gestão' }] : []),
    { id: 'gente', rotulo: g ? 'Presidência e diretoria' : 'Gestão e diretoria', grupo: 'Gestão' },
    { id: 'historia', rotulo: 'Números e história', grupo: 'Gestão' }
  ];
  return (
    <article className={`pat-empresa pat-empresa--${e.estado}`}>
      <header className="pat-empresa__cabeca">
        <div>
          <h3>{e.nome}</h3>
          <p className="nota">{g?.rotulo ?? t.rotulo} em {municipio(e.municipioId).nome} · {e.papel === 'dono' ? 'sua' : e.papel === 'socio' ? `${Math.round(e.parte * 100)}% seus, com ${e.socio}` : `${Math.round(e.parte * 100)}% seus (investidor${fem ? 'a' : ''})`} · {e.unidades > 1 ? `${e.unidades} unidades · ` : ''}{ESTADO_EMPRESA[e.estado]}</p>
        </div>
        <span className={`pat-empresa__estado pat-empresa__estado--${e.estado}`}>{ESTADO_EMPRESA[e.estado]}</span>
      </header>
      <NavTime34 rotulo={`A empresa ${e.nome}`} atual={aba} mudar={setAba} itens={itens} />
      {aba === 'resumo' && (
        <div className="pat-empresa__aba">
          {!g && <dl className="objeto__numeros">
            <div><dt>A sua parte vale</dt><dd>{dinheiroCurto(valorDaParte(e))}</dd></div>
            <div><dt>Você pôs</dt><dd>{dinheiroCurto(e.investido)}</dd></div>
            <div><dt>Caixa da empresa</dt><dd className={e.caixa < 0 ? 'perda' : undefined}>{e.caixa < 0 ? '− ' : ''}{dinheiroCurto(Math.abs(e.caixa))}</dd></div>
            {u && <div><dt>{cap(t.publicoNome[1])} no ano</dt><dd>{u.publico.toLocaleString('pt-BR')}</dd></div>}
            {u && <div><dt>Receita</dt><dd>{dinheiroCurto(u.receita)}</dd></div>}
            {u && <div><dt>Custos</dt><dd>{dinheiroCurto(u.custos)}</dd></div>}
            {u?.apoio ? <div><dt>Patrocínio e apoio</dt><dd>{dinheiroCurto(u.apoio)}</dd></div> : null}
            {u && <div><dt>Resultado</dt><dd className={u.resultado >= 0 ? 'ganho' : 'perda'}>{u.resultado < 0 ? '− ' : ''}{dinheiroCurto(Math.abs(u.resultado))}</dd></div>}
            {u && u.distribuido > 0 && <div><dt>Para você</dt><dd>{dinheiroCurto(Math.round(u.distribuido * e.parte))}</dd></div>}
          </dl>}
          {!u && <p className="nota">{e.estado === 'abrindo' ? (g ? 'Em construção: até o primeiro projeto ficar pronto, a empresa só gasta.' : 'Em obra: o primeiro ano é de custo, sem público.') : 'O primeiro ano ainda não fechou.'}</p>}
          {!g && <p className="nota">Quem toca: {quemToca(e)}{e.papel !== 'investidor' && e.gestao.quem === 'contratada' ? ` — a gestão, até aqui: ${leituraDoGestor(vida, e)}` : ''}. Qualidade {e.qualidade >= 70 ? 'alta' : e.qualidade >= 50 ? 'boa' : e.qualidade >= 35 ? 'caindo' : 'baixa'}; reputação {e.reputacao >= 70 ? 'ótima' : e.reputacao >= 50 ? 'boa' : e.reputacao >= 35 ? 'mediana' : 'fraca'}. Preço {NOME_PRECO_EMPRESA[e.preco]}.{e.distribuir ? '' : ' O lucro fica na empresa.'}</p>}
          {e.acervo && !e.setor?.museu && <p className="nota">Acervo: {e.acervo.pecas} peças, uns {dinheiroCurto(e.acervo.valor)}; conservação {e.acervo.conservacao >= 70 ? 'em dia' : e.acervo.conservacao >= 45 ? 'atrasada' : 'em risco'}{e.acervo.exposicao && vida.t - (e.acervo.tExposicao ?? 0) < 12 ? '; exposição temporária em cartaz' : ''}.</p>}
          {e.zoo && !e.setor?.zoo && <p className="nota">{e.zoo.recintos} recintos, {e.zoo.especies} espécies. Bem-estar animal {e.zoo.bemEstar >= 75 ? 'bom' : e.zoo.bemEstar >= 55 ? 'aceitável' : 'abaixo do exigido'}; licença {e.zoo.licenca ? 'em dia' : 'suspensa'}{e.zoo.conservacao ? '; no programa de conservação' : ''}.</p>}
          {u?.nota && <p className="nota">{u.nota}</p>}
          <PainelDaEmpresa129 vida={vida} agir={agir} e={e} parte="resumo" />
        </div>
      )}
      {aba === 'ano' && temAno && <div className="pat-empresa__aba"><Empresa43 vida={vida} agir={agir} chave={`emp:${e.id}`} /></div>}
      {aba === 'dentro' && temDentro && <div className="pat-empresa__aba"><PainelDoRamo vida={vida} agir={agir} e={e} parte="retrato" /></div>}
      {aba === 'decidir' && manda && (
        <div className="pat-empresa__aba">
          {!g && (
            <section className="e13-bloco" aria-label="A empresa">
              <h4 className="e13-titulo">A empresa</h4>
              <div className="pat-decisoes">
                <div><p className="rotulo-pequeno">Crescer e cuidar</p>{decidir('melhorar', `Reformar e equipar (${custo('melhorar')})`)}{decidir('contratar', 'Contratar mais gente')}{decidir('expandir', `Abrir outra unidade (${custo('expandir')})`)}{!e.setor?.museu && decidir('exposicao', `Montar uma exposição (${custo('exposicao')})`)}{!e.setor?.zoo && decidir('bem_estar', `Ampliar os recintos (${custo('bem_estar')})`)}{decidir('conservacao', 'Entrar num programa de conservação')}</div>
                <div><p className="rotulo-pequeno">Preço e lucro</p>{decidir('preco_popular', 'Preço popular')}{decidir('preco_medio', 'Preço médio')}{decidir('preco_alto', 'Alto padrão')}{decidir('reinvestir', 'Reinvestir o lucro')}{decidir('distribuir', 'Distribuir o lucro')}</div>
                <div><p className="rotulo-pequeno">Quando aperta</p>{decidir('aportar', `Pôr dinheiro seu (${custo('aportar')})`)}{decidir('cortar', 'Cortar a equipe')}</div>
              </div>
              {u && <p className="nota">{lotacao49(e)}</p>}
            </section>
          )}
          {temDentro && <PainelDoRamo vida={vida} agir={agir} e={e} parte="decidir" />}
          <PainelDaEmpresa129 vida={vida} agir={agir} e={e} parte="decidir" />
        </div>
      )}
      {aba === 'gente' && (
        <div className="pat-empresa__aba">
          {manda && (
            <section className="e13-bloco" aria-label="Quem toca">
              <h4 className="e13-titulo">Quem toca</h4>
              <p className="nota">Hoje: {quemToca(e)}{e.gestao.quem === 'contratada' ? ` — até aqui, ${leituraDoGestor(vida, e)}` : ''}. {e.gestao.quem === 'contratada' ? 'Para trocar por alguém de outro perfil, escolha o perfil abaixo.' : 'Contratar alguém libera o seu tempo; o perfil e o que entrega aparecem abaixo.'}</p>
              <div className="grupo-acoes grupo-acoes--linha">
                {e.gestao.quem === 'contratada' ? decidir('assumir', g ? `Assumir a presidência você mesm${fem ? 'a' : 'o'}` : 'Tocar você mesm' + (fem ? 'a' : 'o')) : !g && decidir('contratar_gestor', 'Contratar alguém para tocar')}
              </div>
            </section>
          )}
          <PainelDaEmpresa129 vida={vida} agir={agir} e={e} parte="diretoria" />
        </div>
      )}
      {aba === 'historia' && <div className="pat-empresa__aba"><PainelDaEmpresa129 vida={vida} agir={agir} e={e} parte="historia" /></div>}
      <div className="pat-saida">
        {!saida ? <button type="button" className="link link--discreto" onClick={() => setSaida(true)}>Vender ou fechar…</button> : (
          <div className="pat-confirmar" role="group" aria-label="Sair da empresa">
            <p className="nota">Não se desfaz. Vender a sua parte: uns {dinheiroCurto(valorDeVendaDaParte(e))} (um comprador negocia para baixo).{e.papel !== 'investidor' ? ` Fechar: rescisões e contas${e.zoo ? ', e os animais transferidos para outras instituições' : ''}; o que sobrar das instalações volta.` : ''}</p>
            {decidir('vender_parte', 'Vender um quarto a um investidor (seguir no comando)', 'secundario')}
            {decidir('vender', 'Vender a minha parte', 'secundario')}
            {e.papel !== 'investidor' && !g && decidir('encerrar', 'Fechar as portas', 'secundario')}
            <button type="button" className="botao botao--discreto" onClick={() => setSaida(false)}>Deixar como está</button>
          </div>
        )}
      </div>
    </article>
  );
}

/** VIDA 49: o que "contratar mais gente" muda — só vende mais quem está perto do limite do que a equipe dá conta. */
function lotacao49(e: Empresa): string {
  const t = tipoDeEmpresa(e.tipo);
  const u = e.ultimo;
  if (!u) return '';
  const cap0 = t.capacidade * e.unidades * Math.min(1.3, 0.55 + 0.45 * e.equipe / (t.equipe * e.unidades));
  const uso = cap0 > 0 ? Math.round((u.publico / cap0) * 100) : 0;
  return uso >= 92 ? `A equipe está no limite (${Math.min(100, uso)}% do que dá conta): contratar mais gente vira mais ${t.publicoNome[1]} no ano que vem.` : `A equipe deu conta de folga (${uso}% do que aguenta): contratar mais gente agora só aumenta a folha — o que falta é público, não braço.`;
}

function AbrirEmpresa({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [tipo, setTipo] = useState<TipoEmpresa>('restaurante');
  const sozinho = planoDeAbertura(vida, tipo, false);
  const t = tipoDeEmpresa(tipo);
  return (
    <div className="pat-abrir__corpo">
      <label className="campo"><span className="campo__rotulo">Que empresa</span>
        <select value={tipo} onChange={ev => setTipo(ev.target.value as TipoEmpresa)}>
          {TIPOS_DE_EMPRESA.map(x => <option key={x.id} value={x.id}>{x.rotulo}</option>)}
        </select>
      </label>
      <p className="nota">{t.descricao}</p>
      <dl className="objeto__numeros">
        <div><dt>Para abrir</dt><dd>{dinheiroCurto(sozinho.capital)}</dd></div>
        <div><dt>Custos fixos por ano</dt><dd>{dinheiroCurto(sozinho.custoAnual)}</dd></div>
        <div><dt>Uma casa madura fatura</dt><dd>uns {dinheiroCurto(sozinho.receitaTipica)}/ano</dd></div>
      </dl>
      <p className="nota">{t.obra ? 'Primeiro, um ano de obra: só custo. ' : ''}{t.responsavel ? `Precisa de ${t.responsavel.rotulo}: se não for você, é um salário a mais. ` : ''}O começo é com reputação a construir; o lucro, se vier, não é garantido. {t.apoio ? 'Este tipo quase nunca se paga só com ingresso: depende de patrocínio — e de quem cuide bem.' : ''}</p>
      {!sozinho.disponivel && <p className="nota nota--ruim">{sozinho.motivo}</p>}
      <div className="grupo-acoes grupo-acoes--linha">
        <BotaoAcao vida={vida} acao={{ tipo: 'empresa_abrir', empresa: tipo, comSocio: false }} agir={agir} variante="principal">Abrir sozinh{vida.eu.genero === 'feminino' ? 'a' : 'o'} ({dinheiroCurto(sozinho.capitalDaPessoa)})</BotaoAcao>
        <BotaoAcao vida={vida} acao={{ tipo: 'empresa_abrir', empresa: tipo, comSocio: true }} agir={agir} variante="secundario">Com um sócio, meio a meio ({dinheiroCurto(planoDeAbertura(vida, tipo, true).capitalDaPessoa)})</BotaoAcao>
      </div>
    </div>
  );
}
