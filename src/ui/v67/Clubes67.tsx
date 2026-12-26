/** VIDA 67 · Semana · Torcida e clubes: a organizada, a escola de samba e o clube de tiro (antes, no meio dos Hobbies). */
import { paisDaVida } from '../../motor/mundo/vida';
import type { Aba } from '../navegacao';
import { lazy, Suspense } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { naEstrada70 } from '../../motor/sistemas/estrada70';
import { torcidaAtiva40 } from '../../motor/sistemas/torcida40';
import { cidadeDoCarnaval53, escolaDoBairro53 } from '../../motor/v53/carnaval/tiposCarnaval53';
import { BotaoAcao } from '../comum';
import { Torcida40 } from '../v40/Torcida40';
import { ClubeDeTiro40 } from '../v40/Arsenal40';
import { Partes67, type Parte67 } from './Partes67';

const Carnaval53 = lazy(() => import('../v53/Fase7v53').then(m => ({ default: m.Carnaval53 })));
const ClubesDeLonge71 = lazy(() => import('../v71/DeLonge71').then(m => ({ default: m.ClubesDeLonge71 })));
type ParteClubes = 'torcida' | 'samba' | 'tiro';

export const noSamba67 = (v: Vida) => !!v.carnaval53 && v.carnaval53.saiu === undefined;
const noBrasil67 = (v: Vida) => paisDaVida(v) === 'BR';
/** A seção existe quando há o que fazer nela: a escola de samba a partir dos 12 (no Brasil); a torcida e o tiro, dos 14. */
export const temClubes67 = (v: Vida) => idade(v) >= 14 || noSamba67(v) || (idade(v) >= 12 && noBrasil67(v));

export function Clubes67({ vida, agir, irPara }: { vida: Vida; agir: (a: Acao) => boolean; irPara?: (a: Aba) => void }) {
  const i = idade(vida);
  // VIDA 71: na estrada ou no intercâmbio, só o que é seu e o que dá para fazer de longe.
  if (naEstrada70(vida)) return <Suspense fallback={null}><ClubesDeLonge71 vida={vida} agir={agir} /></Suspense>;
  const partes: Parte67<ParteClubes>[] = [];
  if (i >= 14) partes.push({ id: 'torcida', rotulo: 'Torcida', oque: 'A organizada: os jogos, o cargo, as alas, a sede', ver: () => <Torcida40 vida={vida} agir={agir} /> });
  if (noSamba67(vida)) partes.push({ id: 'samba', rotulo: 'Escola de samba', oque: 'O ano da escola, do enredo à apuração', ver: () => <Suspense fallback={null}><Carnaval53 vida={vida} agir={agir} /></Suspense> });
  else if (i >= 12 && cidadeDoCarnaval53(vida.moradia.municipioId)) partes.push({
    id: 'samba', rotulo: 'Escola de samba', oque: 'A escola do bairro', ver: () => (
      <section className="cotidiano38" aria-labelledby="titulo-samba55">
        <h2 id="titulo-samba55" className="secao-fio">A escola de samba do bairro</h2>
        <p className="nota">A quadra da {escolaDoBairro53(vida.id, vida.moradia.municipioId)} é logo ali. Quem entra vive o ano da escola: o enredo, o samba, o barracão, os ensaios, o desfile e a apuração.</p>
        <BotaoAcao vida={vida} agir={agir} acao={{ tipo: 'personalizar', op: { o: 'carnaval53', acao: 'entrar' } } as never} variante="secundario">Ir à quadra e entrar na ala</BotaoAcao>
      </section>
    )
  });
  else if (i >= 12 && noBrasil67(vida)) partes.push({
    id: 'samba', rotulo: 'Escola de samba', oque: 'Onde ficam as escolas', ver: () => (
      <section className="cotidiano38" aria-labelledby="titulo-samba67">
        <h2 id="titulo-samba67" className="secao-fio">Escola de samba</h2>
        <p className="nota">As escolas que você pode viver por dentro ficam no Rio de Janeiro e em São Paulo. Morando lá, a quadra do bairro aparece aqui.</p>
        {irPara && <button type="button" className="link" onClick={() => irPara('cidade')}>{i >= 18 ? 'Mudar de cidade' : 'Ver a sua cidade'} →</button>}
      </section>
    )
  });
  if (i >= 14) partes.push({ id: 'tiro', rotulo: 'Clube de tiro', oque: 'O treino, as provas, o registro e a caça', ver: () => <ClubeDeTiro40 vida={vida} agir={agir} /> });
  // Abre no que já faz parte da vida.
  const padrao: ParteClubes = torcidaAtiva40(vida) ? 'torcida' : noSamba67(vida) ? 'samba' : vida.armas40?.clube ? 'tiro' : 'torcida';
  if (!partes.length) return <p className="vazio">A torcida organizada e o clube de tiro começam aos 14 anos; a escola de samba, aos 12, no Rio e em São Paulo.</p>;
  return <Partes67 chave="clubes" rotulo="Partes de Torcida e clubes" partes={partes} padrao={padrao} />;
}
