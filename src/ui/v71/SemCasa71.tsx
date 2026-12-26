/** VIDA 71 · a Casa de quem entregou as chaves para viajar: sem endereço, sem aluguel, e o que acontece na volta. */
import type { Vida } from '../../motor/tipos';
import { listaNatural } from '../../motor/texto';
import { estrada70 } from '../../motor/sistemas/estrada70';
import { modeloMoradia } from '../../motor/dados/bens';
import { nomeLugar } from '../../motor/dados/lugares';
import { rotaDe70 } from '../../motor/v70/viagem70';
import type { SecaoVida } from '../navegacao';
import { Linha70 } from '../v70/pecasLar70';

export function SemCasa71({ vida, irSecao, abrirPessoa }: { vida: Vida; irSecao: (s: SecaoVida) => void; abrirPessoa: (id: string) => void }) {
  const a = estrada70(vida);
  if (!a) return null;
  const r = rotaDe70(a.rota), m = vida.moradia, antiga = m.modeloId ? modeloMoradia(m.modeloId).nome : 'casa';
  const junto = a.quem.map(id => vida.pessoas[id]).filter(p => p?.vivo);
  const onde = a.chegou ? r.etapas[r.etapas.length - 1] : r.etapas[Math.min(a.etapa, r.etapas.length - 1)];
  return (
    <section className="cotidiano38" aria-labelledby="titulo-semcasa71" data-sem-casa71>
      <p className="folio__kicker">{r.nome} · {onde.nome}</p>
      <h2 id="titulo-semcasa71" className="lar__frase">Você está sem casa até a volta</h2>
      <p>As chaves {/^(casa|kitnet)/.test(antiga) ? 'da' : 'do'} {antiga} em {nomeLugar(m.municipioId)} foram entregues antes da partida. Não há aluguel nem conta de luz: a cama e a comida de cada parada saem do dinheiro da viagem.</p>
      <p>Na volta, você {junto.length ? `e ${listaNatural(junto.map(p => p.nome))} procuram` : 'procura'} outro lugar na mesma cidade.</p>
      {junto.length > 0 && <><h3>Quem está com você</h3><ul className="linhas70">{junto.map(p => <Linha70 key={p.id} vida={vida} p={p} abrir={abrirPessoa} />)}</ul></>}
      <button type="button" className="botao botao--secundario" onClick={() => irSecao('viagens')}>Ver a viagem</button>
    </section>
  );
}
