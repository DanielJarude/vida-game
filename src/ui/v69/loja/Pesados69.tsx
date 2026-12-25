/** VIDA 69 · CAMINHÕES E ÔNIBUS na forma comum das lojas: o modelo na lista; o zero e os usados, à vista ou financiados, na página. */
import { useState } from 'react';
import type { Vida } from '../../../motor/tipos';
import { CATEGORIA57, descricaoDaEpoca57, modeloPesado57, type Carroceria57 } from '../../../motor/dados57/pesados57';
import { anoDe } from '../../../motor/tempo';
import { disponivel } from '../../../motor/sistemas/dinheiro';
import { ofertaDeCompra57, pesados57, temCat57 } from '../../../motor/v57/estrada/estrada57';
import { BotaoAcao, Escolha } from '../../comum';
import { dinheiroCheio, dinheiroCurto } from '../../leituraMaterial';
import { DesenhoPesado66 } from '../../v66/DesenhoPesado66';
import { acaoDaEstrada, Habilitacao66, pesadosAVenda66 } from '../../v66/Pesados66';
import { Loja69, type Agir69, type Item69 } from './Loja69';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
type Uso = 0 | 6 | 14;
const PRECOS = [{ id: '', rotulo: 'Qualquer preço' }, { id: 'p150', rotulo: 'Até 150 mil', max: 150_000 }, { id: 'p400', rotulo: '150 a 400 mil', min: 150_000, max: 400_000 }, { id: 'pmais', rotulo: 'Mais de 400 mil', min: 400_000 }];

function PaginaDoPesado({ vida, agir, modelo, usado }: { vida: Vida; agir: Agir69; modelo: Carroceria57; usado: boolean }) {
  const ano = anoDe(vida.t), m = modeloPesado57(modelo);
  const usos = ([0, 6, 14] as Uso[]).filter(a => ano - a >= m.desde);
  const [uso, setUso] = useState<Uso>(usado && usos.length > 1 ? 6 : 0);
  const [forma, setForma] = useState<'vista' | 'fin'>('vista');
  const [comprado, setComprado] = useState(false);
  const of = ofertaDeCompra57(vida, modelo, uso), fin = forma === 'fin', tenho = pesados57(vida).filter(p => p.modelo === modelo).length;
  return (
    <div className="produto69__corpo">
      <div className="produto69__img"><DesenhoPesado66 modelo={modelo} largura={320} anoFab={ano - uso} /></div>
      <div className="produto69__texto">
        <p className="produto69__preco">{dinheiroCheio(of.preco)}</p>
        {comprado && <p className="lugar-comprou" role="status">Comprado: {m.artigo} {m.nome} já está na sua garagem, em Patrimônio.</p>}
        <p>{m.descricao}</p>
        {usos.length > 1 && <Escolha rotulo="Estado" valor={String(uso)} aoMudar={x => { setUso(Number(x) as Uso); setComprado(false); }} opcoes={usos.map(a => ({ id: String(a), rotulo: a ? `${a} anos de uso` : 'Zero quilômetro' }))} />}
        <Escolha rotulo="Forma de pagamento" valor={forma} aoMudar={setForma} opcoes={[{ id: 'vista', rotulo: 'À vista' }, { id: 'fin', rotulo: 'Financiar' }]} />
        <dl className="produto69__fatos">
          <div><dt>{fin ? 'Entrada, hoje' : 'Você paga hoje'}</dt><dd><strong>{dinheiroCheio(fin ? of.entrada : of.preco)}</strong></dd></div>
          {fin && <div><dt>Parcela</dt><dd>{dinheiroCheio(of.parcela)} × 48</dd></div>}
          <div><dt>Leva</dt><dd>{m.uso === 'carga' ? `${m.capacidade} toneladas` : `${m.capacidade} pessoas`}</dd></div>
          <div><dt>Ano</dt><dd>{ano - uso} · {descricaoDaEpoca57(m, ano - uso)}</dd></div>
          {uso > 0 && <div><dt>Rodou</dt><dd>{of.km.toLocaleString('pt-BR')} km · motor em {of.motor}%</dd></div>}
          <div><dt>Para dirigir</dt><dd>{cap(CATEGORIA57[m.cat].nome)}{temCat57(vida, m.cat) ? ' (você tem)' : ' (você ainda não tem)'}</dd></div>
          <div><dt>Parado, por ano</dt><dd>{dinheiroCurto(of.preco * 0.02)} de licenciamento e seguro</dd></div>
          {tenho > 0 && <div><dt>Na garagem</dt><dd>{tenho}</dd></div>}
        </dl>
        <div className="produto69__acoes"><BotaoAcao vida={vida} agir={a => { const ok = agir(a); if (ok) setComprado(true); return ok; }} variante="principal" acao={acaoDaEstrada({ acao: 'comprar', modelo, idade: uso, ...(fin ? { financiar: true } : {}) })}>{fin ? 'Financiar' : 'Comprar à vista'}</BotaoAcao></div>
      </div>
    </div>
  );
}

export function Pesados69({ vida, agir, comHabilitacao }: { vida: Vida; agir: Agir69; comHabilitacao?: boolean }) {
  const ano = anoDe(vida.t), tipos = pesadosAVenda66(vida);
  if (!tipos.length) return <p className="nota">Ainda não há caminhão nem ônibus à venda nesta época.</p>;
  const bolso = Math.max(0, disponivel(vida));
  const itens: Item69[] = tipos.map(m => ({
    id: m.id, nome: cap(m.nome), secoes: [m.uso === 'carga' ? 'carga' : 'gente'], sub: m.uso === 'carga' ? `${m.capacidade} toneladas` : `${m.capacidade} pessoas`, busca: m.descricao, atr: { uso: m.uso === 'carga' ? 'carga' : 'gente', cat: m.cat },
    ofertas: ([0, 6, 14] as Uso[]).filter(a => ano - a >= m.desde).map(a => ({ preco: ofertaDeCompra57(vida, m.id, a).preco, atr: { estado: a ? 'usado' : 'novo' } })), img: l => <DesenhoPesado66 modelo={m.id} largura={l} anoFab={ano} />, dados: { modelo: m.id }
  }));
  return (
    <Loja69 vida={vida} agir={agir} loja="pesados" itens={itens} secoes={[{ id: 'carga', nome: 'Carga' }, { id: 'gente', nome: 'Passageiros' }]} um="veículo" varios="veículos" precos={PRECOS}
      cabe={p => p * 0.25 <= bolso} notaDoBolso="Cabe no bolso: o que dá para pagar à vista ou com a entrada de 25%."
      filtros={[{ id: 'uso', rotulo: 'Para levar', opcoes: [{ id: 'carga', rotulo: 'Carga' }, { id: 'gente', rotulo: 'Passageiros' }] }, { id: 'estado', rotulo: 'Estado', opcoes: [{ id: 'novo', rotulo: 'Zero quilômetro' }, { id: 'usado', rotulo: 'Usados' }] },
        { id: 'cat', rotulo: 'Habilitação', todos: 'Todas', opcoes: (['C', 'D', 'E'] as const).map(c => ({ id: c, rotulo: `${cap(CATEGORIA57[c].nome)}${temCat57(vida, c) ? ' (você tem)' : ''}` })) }]}
      intro={<>
        <p className="nota">Para ter na garagem ou para trabalhar: comprar não pede habilitação especial. A categoria C, D ou E só faz falta para dirigir.</p>
        {comHabilitacao && <details className="estrada57__livro"><summary>A habilitação para dirigir caminhão e ônibus</summary><Habilitacao66 vida={vida} agir={agir} /></details>}
      </>}
      pagina={(x, ofertas) => <PaginaDoPesado key={x.id} vida={vida} agir={agir} modelo={x.id as Carroceria57} usado={ofertas.every(o => o.atr?.estado === 'usado')} />} />
  );
}
