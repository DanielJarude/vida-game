/** VIDA 76 · o prêmio de uma conquista, desenhado: a peça de vestir no corpo, a tatuagem no papel, o móvel e o veículo sozinhos. */
import type { ReactElement } from 'react';
import type { Visual } from '../../motor/tipos';
import type { Premio76 } from '../../motor/dados76/conquistas76';
import { itemEstilo } from '../../motor/dados/estilo';
import { desenhoDeTatuagem } from '../../motor/dados/tatuagens';
import { Figura, focoDaPeca } from '../avatar/Figura';
import { visualComPecaDoRosto } from '../avatar/MiniaturaDaPeca';
import { Retrato } from '../avatar/Retrato';
import { caixaNativa, DesenhoDaTatuagem } from '../avatar/tatuagens';
import { DesenhoExclusivo70 } from '../ilustracao/exclusivos70';
import { ROSTOS70 } from '../v70/rostosDesafio70';

/** Quem veste as peças na vitrine das conquistas (ninguém de uma vida). */
const { chapeu: _c, oculos: _o, superior: _s, ...MODELO } = ROSTOS70.herdeira.visual;
const modelo = MODELO as Visual;

export function ArtePremio76({ p, largura = 84 }: { p: Premio76; largura?: number }): ReactElement | null {
  if (p.tipo === 'casa' || p.tipo === 'carro' || p.tipo === 'moto') return <DesenhoExclusivo70 id={p.id} largura={Math.round(largura * 1.2)} rotulo={p.nome} />;
  if (p.tipo === 'tatuagem') {
    const d = desenhoDeTatuagem(p.id);
    if (!d) return null;
    const [w, h] = caixaNativa(d);
    return <svg className="arte76__papel" viewBox={`${w / 2 - 13} ${h / 2 - 13} 26 26`} width={largura} height={largura} role="img" aria-label={`Tatuagem: ${p.nome}`}><rect x={w / 2 - 13} y={h / 2 - 13} width="26" height="26" rx="2.4" fill="#f4ecdc" /><DesenhoDaTatuagem id={p.id} tinta="#1f2328" cor={x => x} traco={1.1} /></svg>;
  }
  const it = itemEstilo(p.id);
  if (!it) return null;
  if (it.lugar === 'joia') return <Retrato visual={visualComPecaDoRosto(modelo, p.id)} genero="feminino" idade={30} semente="eu" tamanho={largura} rotulo={p.nome} soCabeca={false} />;
  // A estampa e a costura só entram a partir de 110 (`Figura`): desenha-se grande, e a folha de estilo mostra no tamanho da lista.
  return <Figura visual={modelo} genero="feminino" idade={30} semente="eu" corpo="mediano" pecas={[{ itemId: p.id, id: `${p.id}-vitrine` }]} largura={Math.max(112, largura)} semFundo foco={focoDaPeca('feminino', 'mediano', 30, it.lugar ?? 'corpo')} rotulo={p.nome} />;
}
