import type { FichaDeVeiculo } from '../../../motor/sistemas/vitrineDeVeiculos36';
import { dinheiroCurto } from '../../leituraMaterial';

/** VIDA 36 · a comparação lado a lado (até três): o que cada um traz e custa, com os números do catálogo. */
export function Comparacao69({ fichas, tirar }: { fichas: FichaDeVeiculo[]; tirar: (id: string) => void }) {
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
