/** VIDA 71 · o que as telas dos sete ofícios dividem. */
import type { Vida } from '../../motor/tipos';
import type { Gente70 } from '../../motor/v70/dados/molde70';
import type { OpOficina71 } from '../../motor/v71/oficina71';
import type { Passo71 } from '../../motor/v71/oficinaComum71';
import { BotaoAcao } from '../comum';
import { Rosto70 } from '../v70/pecasLar70';
import { acao71, RostoG71, type P71 } from './pecasPalco71';
export type { P71 } from './pecasPalco71';

export const A = (op: Record<string, unknown>) => acao71({ o: 'oficina71', ...op } as OpOficina71);
export const Rosto = ({ vida, g, t = 56 }: { vida: Vida; g: Gente70; t?: number }) => <RostoG71 vida={vida} g={g} chave={`ofi-${g.nome}-${g.sobrenome}`} t={t} />;
export const Quem = ({ vida, p }: { vida: Vida; p: Passo71 }) => <div className="quem71">{p.q ? <Rosto70 vida={vida} p={p.q} t={56} /> : p.g ? <Rosto vida={vida} g={p.g} /> : null}<p>{p.texto}</p></div>;
/** Uma decisão que dá lugar à seguinte: a resposta fica na tela de quem chama (`useNoLugar71`), sem folha por cima. */
export const Pede71 = ({ vida, agir, p, acao, titulo }: P71 & { p: Passo71; acao: string; titulo: string }) => <div className="pede71"><h4>{titulo}</h4><p className="pede71__t">{p.titulo}</p><Quem vida={vida} p={{ ...p, g: undefined }} />
  <div className="opcoes68">{p.ops.map(x => <BotaoAcao key={x.i} vida={vida} agir={agir} acao={A({ acao, n: x.i })}><b>{x.rotulo}</b><small>{x.ef}</small></BotaoAcao>)}</div></div>;
