/**
 * VIDA 69 · A LOJA DE VEÍCULOS (concessionária, usados, motos, náutica, aeroclube, garagem de colecionador): a forma
 * comum das lojas, e na página do veículo a negociação: pedir desconto, test drive e o seu usado na troca.
 */
import { useState } from 'react';
import type { Veiculo, Vida } from '../../../motor/tipos';
import { condicoesVeiculo, disponibilidade, valorNaTroca69, type Acao } from '../../../motor/acoes';
import { disponivel } from '../../../motor/sistemas/dinheiro';
import { formaDaVersao, modeloVeiculo, nomeDaVersao, versaoVeiculo, NOME_FORMA, PALAVRA_FAIXA, type FormaVeiculo } from '../../../motor/dados/bens';
import { corConcordada } from '../../../motor/dados/pertences';
import { catalogoDeVeiculos, ofertaDeVeiculo, type OfertaVeiculo } from '../../../motor/sistemas/mercado';
import { negocioDe69 } from '../../../motor/sistemas/negocio69';
import { veiculosParaVoce } from '../../../motor/sistemas/relevancia';
import { nomeComCor, vecFeminino } from '../../../motor/sistemas/veiculos';
import { fichaDoVeiculo } from '../../../motor/sistemas/vitrineDeVeiculos36';
import { leituraDaHabilitacao, temHabilitacao } from '../../../motor/sistemas/habilitacoes';
import { habilitacaoDaVida } from '../../../motor/sistemas/autoescola';
import { dependeDosResponsaveis } from '../../../motor/sistemas/pedidosDaCrianca';
import { textoLocal } from '../../../motor/mundo/locais';
import { TENTATIVAS69 } from '../../../motor/v69/carro69';
import { custosAntesDeComprarVeiculo } from '../../leituraPatrimonio';
import { dinheiroCheio, dinheiroCurto } from '../../leituraMaterial';
import { BotaoAcao, Escolha } from '../../comum';
import { PedidoDeVeiculo } from '../../jogo/Alcance';
import { DesenhoVeiculo } from '../../jogo/material/Desenhos';
import { AntesDeDecidir } from './AntesDeDecidir69';
import { Comparacao69 } from './Comparacao69';
import { Loja69, type Agir69, type Item69 } from './Loja69';

const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const SECOES: { id: string; nome: string; formas: FormaVeiculo[] }[] = [
  { id: 'compactos', nome: 'Compactos e hatches', formas: ['compacto', 'hatch'] }, { id: 'sedas', nome: 'Sedãs', formas: ['seda'] },
  { id: 'suvs', nome: 'SUVs', formas: ['suv', 'suv_medio', 'suv_grande'] }, { id: 'picapes', nome: 'Picapes', formas: ['picape'] }, { id: 'esportivos', nome: 'Esportivos', formas: ['esportivo'] },
  { id: 'motos', nome: 'Motos de rua e scooters', formas: ['cub', 'scooter', 'street'] }, { id: 'motos_grandes', nome: 'Motos esportivas e clássicas', formas: ['esportiva', 'cruiser'] }, { id: 'trilha', nome: 'Trilha e quadriciclos', formas: ['trail', 'quadriciclo'] },
  { id: 'bicicletas', nome: 'Bicicletas e patinetes', formas: ['urbana', 'estrada', 'mtb', 'eletrica', 'patinete'] },
  { id: 'jetski', nome: 'Motos aquáticas', formas: ['jetski'] }, { id: 'lanchas', nome: 'Lanchas e iates', formas: ['lancha', 'iate', 'barco_pesca'] }, { id: 'vela', nome: 'Veleiros e catamarãs', formas: ['veleiro', 'catamara'] },
  { id: 'avioes', nome: 'Aviões', formas: ['ultraleve', 'monomotor', 'asa_baixa', 'bimotor', 'jato'] }, { id: 'helicopteros', nome: 'Helicópteros', formas: ['helicoptero'] },
  { id: 'outros', nome: 'Motorhomes e outros', formas: ['motorhome'] }
];
const PRECOS = [{ id: '', rotulo: 'Qualquer preço' }, { id: 'v30', rotulo: 'Até 30 mil', max: 30_000 }, { id: 'v90', rotulo: '30 a 90 mil', min: 30_000, max: 90_000 }, { id: 'v200', rotulo: '90 a 200 mil', min: 90_000, max: 200_000 }, { id: 'v500', rotulo: '200 a 500 mil', min: 200_000, max: 500_000 }, { id: 'vmais', rotulo: 'Mais de 500 mil', min: 500_000 }];
const SOBRE: Record<OfertaVeiculo['lugar'], string> = {
  usados: 'Usado custa menos e dá mais oficina. Cada anúncio tem uma história.', concessionaria: 'Zero quilômetro: garantia, cheiro de novo, e o valor cai assim que sai da loja.',
  colecionador: 'Superesportivo perde muito valor nos primeiros anos; clássico anda com o mercado de colecionador, que sobe e desce. Oficina de marca, peça cara.',
  nautica: 'Barco é caro de comprar e mais caro de manter: marina, seguro, combustível, o casco que pede cuidado.', aeroclube: 'Avião é raro e caro: hangar, inspeção obrigatória, seguro. Uma conta de empresa.', motos: 'Moto e bicicleta: baratas de manter, expostas no trânsito.'
};
const formaDe = (o: OfertaVeiculo) => formaDaVersao(versaoVeiculo(o.versaoId), o.modeloId);
const nomeDe = (o: OfertaVeiculo) => { const x = versaoVeiculo(o.versaoId); return x ? nomeDaVersao(x) : cap(modeloVeiculo(o.modeloId).nome); };
const corDe = (o: OfertaVeiculo) => corConcordada(o.corNome, vecFeminino({ versaoId: o.versaoId, modeloId: o.modeloId }));
const Desenho = ({ o, l }: { o: OfertaVeiculo; l: number }) => <DesenhoVeiculo forma={formaDe(o)} semente={o.versaoId ?? o.modeloId} versaoId={o.versaoId} cor={o.cor} estado={o.estado} largura={l} rotulo={`${NOME_FORMA[formaDe(o)]}, ${corDe(o)}`} />;

export function Veiculos69({ vida, agir, lugar }: { vida: Vida; agir: Agir69; lugar: OfertaVeiculo['lugar'] }) {
  const { para } = veiculosParaVoce(vida, lugar);
  const motivos = new Map(para.map(x => [x.item.id, x.motivo]));
  const catalogo = [...new Map([...catalogoDeVeiculos(vida, lugar), ...para.map(x => x.item)].map(o => [o.id, o])).values()].map(o => ofertaDeVeiculo(vida, o.id) ?? o);
  const secaoDe = (o: OfertaVeiculo) => SECOES.find(s => s.formas.includes(formaDe(o)))?.id ?? 'outros';
  const cnh = vida.trabalho.licencas.includes('cnh');
  const itens: Item69[] = catalogo.map(o => {
    const f = fichaDoVeiculo(o);
    return {
      id: o.id, nome: nomeDe(o), secoes: [secaoDe(o), ...(motivos.has(o.id) ? ['para_voce'] : [])], busca: `${f.classe} ${f.categoria} ${NOME_FORMA[formaDe(o)]}`,
      sub: `${o.anoFabricacao} · ${o.usado ? 'usado' : 'zero km'}`, selo: motivos.get(o.id) ?? o.nota55,
      ofertas: [{ marca: f.marca || undefined, preco: o.preco }], atr: { condicao: o.usado ? 'usado' : 'novo', faixa: f.faixa ?? '' }, ordem: { nova: o.anoFabricacao, conforto: f.conforto },
      img: l => <Desenho o={o} l={Math.round(l * 1.25)} />, desejo: { tipo: 'veiculo', id: o.versaoId ?? o.modeloId, loja: lugar, variante: o.cor }, dados: { oferta: o.id }
    };
  });
  const usadas = new Set(itens.flatMap(x => x.secoes));
  const bolso = disponivel(vida);
  return (
    <Loja69 vida={vida} agir={agir} loja={`veiculos:${lugar}`} itens={itens} um="veículo" varios="veículos" cartao="grade69--larga" precos={PRECOS}
      secoes={[...(para.length ? [{ id: 'para_voce', nome: 'Para você, agora' }] : []), ...SECOES.filter(s => usadas.has(s.id))]}
      inicial={lugar === 'concessionaria' && itens.some(x => x.atr?.condicao === 'novo') ? { condicao: 'novo' } : lugar === 'usados' && itens.some(x => x.atr?.condicao === 'usado') ? { condicao: 'usado' } : undefined}
      filtros={[{ id: 'condicao', rotulo: 'Novo ou usado', todos: 'Novos e usados', opcoes: [{ id: 'novo', rotulo: 'Novos' }, { id: 'usado', rotulo: 'Usados' }] }, { id: 'faixa', rotulo: 'Faixa', todos: 'Qualquer', opcoes: (['economica', 'intermediaria', 'alta'] as const).map(x => ({ id: x, rotulo: PALAVRA_FAIXA[x] })) }]}
      ordens={[{ id: 'nova', rotulo: 'Ano mais novo' }, { id: 'conforto', rotulo: 'Mais confortável' }]}
      cabe={x => (x >= 8000 ? x * 0.2 : x) <= bolso} notaDoBolso="O que dá para pagar à vista ou com 20% de entrada. A parcela ainda precisa caber na sua renda."
      intro={<>
        <p className="nota">{SOBRE[lugar]}{!cnh && (lugar === 'concessionaria' || lugar === 'usados') ? ` Sem ${habilitacaoDaVida(vida).a}, não dá para dirigir.` : !cnh && lugar === 'motos' ? ` Moto pede ${habilitacaoDaVida(vida).a}; bicicleta, não.` : ''}</p>
        {(lugar === 'nautica' || lugar === 'aeroclube') && <Habilitacao vida={vida} agir={agir} lugar={lugar} />}
        {!para.length && <p className="nota">{motivoDeNadaCaber(vida, catalogo)}</p>}
      </>}
      comparar={(ids, tirar) => <Comparacao69 fichas={ids.map(id => catalogo.find(o => o.id === id)).filter((o): o is OfertaVeiculo => !!o).map(fichaDoVeiculo)} tirar={tirar} />}
      pagina={x => <PaginaDoVeiculo vida={vida} agir={agir} o={catalogo.find(o => o.id === x.id)!} />} />
  );
}

function Habilitacao({ vida, agir, lugar }: { vida: Vida; agir: Agir69; lugar: 'nautica' | 'aeroclube' }) {
  const h = lugar === 'nautica' ? 'nautica' as const : temHabilitacao(vida, 'piloto') ? 'multimotor' as const : 'piloto' as const;
  return (
    <div className="habilitacao">
      <p className="nota">Ter não é saber operar. {h === 'multimotor' ? 'Você tem a licença de piloto. ' : ''}{leituraDaHabilitacao(vida, h)}{lugar === 'aeroclube' ? ' O jato executivo voa com tripulação própria.' : ''}</p>
      <BotaoAcao vida={vida} acao={{ tipo: 'habilitacao', qual: h }} agir={agir} variante="discreto" ocultarBloqueado ocultarImpossivel>{h === 'nautica' ? 'Fazer o curso de habilitação náutica' : h === 'multimotor' ? 'Fazer a habilitação de multimotor' : 'Começar a formação de piloto'}</BotaoAcao>
    </div>
  );
}

/** Por que nada aparece "para você": a carteira, a idade, o dinheiro. */
function motivoDeNadaCaber(vida: Vida, ofertas: OfertaVeiculo[]): string {
  const barato = [...ofertas].sort((a, b) => a.preco - b.preco)[0];
  if (!barato) return 'Nada à venda agora.';
  if (modeloVeiculo(barato.modeloId).cnh && !vida.trabalho.licencas.includes('cnh')) return `Sem ${habilitacaoDaVida(vida).a}, nenhum destes sai da loja com você: ${habilitacaoDaVida(vida).escola === 'autoescola' ? 'a autoescola fica' : 'as aulas e a prova ficam'} em Compras, em Transporte.`;
  const d = disponibilidade(vida, { tipo: 'comprar_veiculo', ofertaId: barato.id, financiar: false });
  const f = disponibilidade(vida, { tipo: 'comprar_veiculo', ofertaId: barato.id, financiar: true });
  return `Nada cabe agora. O mais barato (${dinheiroCurto(barato.preco)}): ${d.motivo ?? 'à vista não dá'}${f.motivo && f.motivo !== d.motivo ? ` Financiado: ${f.motivo.charAt(0).toLowerCase() + f.motivo.slice(1)}` : ''}`;
}

const PEDIDOS = [0.03, 0.08, 0.15];
function PaginaDoVeiculo({ vida, agir, o }: { vida: Vida; agir: Agir69; o: OfertaVeiculo }) {
  const m = modeloVeiculo(o.modeloId);
  const x = versaoVeiculo(o.versaoId);
  const n = negocioDe69(vida, o.id);
  const [financiar, setFinanciar] = useState(false);
  const [entradaPct, setEntradaPct] = useState<'min' | '50'>('min');
  const [troca, setTroca] = useState('');
  const meus = vida.financas.bens.filter((b): b is Veiculo => b.tipo === 'veiculo');
  const valor = troca ? valorNaTroca69(vida, troca) : undefined;
  const aPagar = Math.max(0, o.preco - (valor?.valor ?? 0));
  const podeFinanciar = aPagar >= 8000;
  const fin = financiar && podeFinanciar;
  const entrada = Math.round(aPagar * (entradaPct === 'min' ? 0.2 : 0.5));
  const c = condicoesVeiculo(vida, aPagar, fin, entrada);
  const infantil = dependeDosResponsaveis(vida) && m.categoria === 'bicicleta';
  const op = (op: { fazer: 'pedir'; menos: number } | { fazer: 'testar' }): Acao => ({ tipo: 'personalizar', op: { o: 'carro69', ofertaId: o.id, ...op } });
  const restam = TENTATIVAS69 - (n?.rodadas ?? 0);
  const eBom = `Conforto ${m.conforto} de 5, e ${o.usado ? 'o anúncio dizia a verdade' : 'nada fora do lugar'}.`;
  return (
    <div className="produto69__corpo">
      <div className="produto69__img"><Desenho o={o} l={340} /></div>
      <div className="produto69__texto">
        <p className="nota">{o.anoFabricacao} · {o.usado ? `usado, ${o.historico}, ${o.estado >= 80 ? 'bem conservado' : o.estado >= 60 ? 'com marcas de uso' : 'cansado'}` : 'zero km'} · {corDe(o)}{x ? ` · ${[x.acabamento, x.dica].filter(Boolean).join(' · ')}` : ''}</p>
        <p className="produto69__preco">{dinheiroCheio(o.preco)}{n && n.preco < n.tabela && <s aria-label={`Antes, ${dinheiroCheio(n.tabela)}`}>{dinheiroCheio(n.tabela)}</s>}</p>
        <p>{x?.descricao ?? m.descricao}</p>
        {!infantil && (
          <section className="negocio69" aria-label="Negociar">
            <h3>Negociar</h3>
            {n?.fala && <p className="negocio69__fala" role="status">{n.fala}</p>}
            {n?.fim ? <p className="nota">Conversa encerrada: este é o preço final.</p> : <>
              <p className="nota">{n?.rodadas ? (restam === 1 ? 'Mais uma tentativa.' : `Mais ${restam} tentativas.`) : 'Você tem três tentativas. Pedir pouco costuma passar; pedir muito pode render uma contraproposta.'}</p>
              <div className="fichas69">{PEDIDOS.map(p => <BotaoAcao key={p} vida={vida} acao={op({ fazer: 'pedir', menos: p })} agir={agir} variante="discreto">{`Pedir ${Math.round(p * 100)}% a menos`}</BotaoAcao>)}</div>
            </>}
            {n?.teste ? <p className="negocio69__fala">{n.teste === 'defeito' ? 'No test drive apareceu um barulho na suspensão. O vendedor baixou 5% para não perder a venda; o conserto fica por sua conta.' : `Test drive feito. ${eBom}`}</p>
              : <BotaoAcao vida={vida} acao={op({ fazer: 'testar' })} agir={agir} variante="discreto">{m.categoria === 'carro' || m.categoria === 'moto' ? 'Fazer test drive' : 'Experimentar antes'}</BotaoAcao>}
            {meus.length > 0 && <label className="campo"><span className="campo__rotulo">Dar um seu na troca</span>
              <select value={troca} onChange={ev => setTroca(ev.target.value)}><option value="">Não, só comprar</option>{meus.map(b => { const v = valorNaTroca69(vida, b.id); return <option key={b.id} value={b.id} disabled={!v.ok}>{cap(nomeComCor(b))} {b.anoFabricacao ?? ''}: {v.ok ? `vale ${dinheiroCurto(v.valor)}` : 'a loja não aceita'}</option>; })}</select>
            </label>}
          </section>
        )}
        {podeFinanciar && !infantil && <Escolha rotulo="Forma de pagamento" valor={fin ? 'fin' : 'vista'} aoMudar={y => setFinanciar(y === 'fin')} opcoes={[{ id: 'vista', rotulo: 'À vista' }, { id: 'fin', rotulo: 'Financiar' }]} />}
        {fin && <Escolha rotulo="Entrada" valor={entradaPct} aoMudar={setEntradaPct} opcoes={[{ id: 'min', rotulo: 'Entrada de 20%' }, { id: '50', rotulo: 'Entrada de 50%' }]} />}
        <dl className="produto69__fatos">
          {valor?.ok && <div><dt>Seu usado na troca</dt><dd>− {dinheiroCheio(Math.min(valor.valor, o.preco))}</dd></div>}
          {valor?.ok && valor.valor > o.preco && <div><dt>A loja devolve</dt><dd>{dinheiroCheio(valor.valor - o.preco)}</dd></div>}
          <div><dt>{fin ? 'Entrada, hoje' : 'Você paga hoje'}</dt><dd><strong>{dinheiroCheio(fin ? c.entrada : aPagar)}</strong></dd></div>
          {fin && <div><dt>Parcela</dt><dd>{dinheiroCheio(c.parcela)} × {c.meses}</dd></div>}
          {fin && <div><dt>Total pago</dt><dd>{dinheiroCurto(c.total)}</dd></div>}
          <div><dt>{m.raro ? 'Para manter' : 'Para rodar'}</dt><dd>uns {dinheiroCurto(x?.usoMensal ?? m.usoMensal)}/mês{m.taxaAnual ? (m.categoria === 'embarcacao' ? ' + seguro e marina' : m.categoria === 'aeronave' ? ' + seguro, hangar e inspeção' : ` + ${textoLocal(vida, 'impostoVeiculo')} e seguro`) : ''}</dd></div>
          {m.categoria === 'carro' && <div><dt>Lugares</dt><dd>{x?.lugares ?? m.lugares}</dd></div>}
        </dl>
        {m.habilitacao && <p className="nota">{leituraDaHabilitacao(vida, m.habilitacao)}</p>}
        {m.tripulacao && <p className="nota">Voa com tripulação contratada (dois pilotos com a habilitação do tipo): você não pilota.</p>}
        {m.patrimonioMin && <p className="nota">Quem vende pede patrimônio de pelo menos {dinheiroCurto(m.patrimonioMin)}.</p>}
        <div className="produto69__acoes">
          {infantil ? <PedidoDeVeiculo vida={vida} modeloId={m.id} preco={o.preco} agir={agir} />
            : <BotaoAcao vida={vida} acao={{ tipo: 'comprar_veiculo', ofertaId: o.id, financiar: fin, entrada, ...(troca ? { troca } : {}) }} agir={agir} variante="principal">{fin ? 'Financiar' : 'Comprar'}</BotaoAcao>}
        </div>
        <AntesDeDecidir linhas={custosAntesDeComprarVeiculo(vida, o)} />
      </div>
    </div>
  );
}
