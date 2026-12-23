/** VIDA 38 · bloco 3 — o dia a dia: passeios, torcida e bico (na aba de atividades); cartas e presentes (na aba de gente). */
import type { Acao } from '../../motor/acoes';
import { BotaoAcao } from '../comum';
import { disponibilidade } from '../../motor/acoes';
import { podeTentar } from '../../motor/plausibilidade';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';

type Props = { vida: Vida; agir: (a: Acao) => boolean };
const P = (op: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op });

/** VIDA 67: a torcida, o samba e o tiro ganharam a seção deles (`v67/Clubes67`). */
export function Passeios67({ vida, agir }: Props) {
  return (
    <>
    <section className="cotidiano38" aria-labelledby="titulo-passeios38">
      <h2 id="titulo-passeios38" className="secao-fio">Passeios e dia a dia</h2>
      <p className="nota">Passeios valem uma vez por ano cada um. Sem custo, mas com efeito no corpo e na cabeça.</p>
      <div className="grupo-acoes grupo-acoes--linha">
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'passear', local: 'praia' })} variante="secundario">Ir à praia</BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'passear', local: 'parque' })} variante="secundario">Ir ao parque</BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'passear', local: 'pesca' })} variante="secundario">Pescar</BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'passear', local: 'caminhada' })} variante="secundario">Fazer uma caminhada</BotaoAcao>
        {idade(vida) >= 14 && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'bico' })} variante="secundario">Fazer um serviço para vizinhos</BotaoAcao>}
      </div>
    </section>
    </>
  );
}

export function CartasEPresentes({ vida, agir }: Props) {
  const pessoas = Object.keys(vida.vinculos).filter(id => vida.pessoas[id] && !vida.vinculos[id].convivio?.includes('casa')).slice(0, 8);
  if (!pessoas.length) return null;
  // VIDA 63: se o presente está barrado pelo mesmo motivo para todos (falta de dinheiro), o motivo é dito uma vez, acima da lista.
  const ds = pessoas.map(id => disponibilidade(vida, P({ o: 'presente', pessoaId: id })));
  const motivoComum = ds.length > 1 && !podeTentar(ds[0]) && ds[0].motivo && ds.every(d => !podeTentar(d) && d.motivo === ds[0].motivo) ? ds[0].motivo : undefined;
  return (
    <section className="cotidiano38" aria-labelledby="titulo-cartas38">
      <h2 id="titulo-cartas38" className="secao-fio">Cartas e presentes</h2>
      <p className="nota">Para quem está longe. Uma carta por ano para cada pessoa; o presente custa e aproxima mais.</p>
      {motivoComum && <p className="nota">Os presentes estão apagados por um motivo só: {motivoComum}</p>}
      <ul className="cotidiano38__lista">
        {pessoas.map(id => (
          <li key={id} className="grupo-acoes grupo-acoes--linha">
            <span>{vida.pessoas[id].nome}</span>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'carta', pessoaId: id })} variante="secundario">Escrever</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'presente', pessoaId: id })} variante="secundario" semMotivo={!!motivoComum}>Mandar um presente</BotaoAcao>
          </li>
        ))}
      </ul>
    </section>
  );
}
