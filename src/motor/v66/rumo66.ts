/**
 * VIDA 66 · AS PORTAS FORA DE LUGAR. "Abrir uma agência de atletas" e "viver da estrada" apareciam em Trabalho · Agora no
 * meio de qualquer carreira (o atacante com contrato via as duas embaixo do próximo jogo). Aqui mora a regra:
 *
 *   Agora           mostra o que a pessoa FAZ: a agência aberta, a estrada de quem vive dela
 *   Procurar trabalho · Negócio próprio   mostra as portas, para quem quer mudar de rumo
 *   atleta em atividade                   não vê porta nenhuma: primeiro encerra a carreira
 */
import type { Vida } from '../tipos';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { estrada57De, integralFora, pesados57, temCat57 } from '../v57/estrada/estrada57';

/** Quem joga hoje: com contrato, sem clube à espera de proposta, ou na base. */
export function atletaEmAtividade66(v: Vida): boolean {
  const fase = v.caminhos.esporte?.fase;
  return fase === 'profissional' || fase === 'base' || ocupacaoOuNula(v.trabalho.atual?.ocupacaoId ?? '')?.trilha === 'atleta';
}
/** A estrada em Trabalho · Agora: quem trabalha nela, quem tem um caso à espera, ou quem tem o veículo (ou a categoria) e o tempo livre para rodar. */
export function viveDaEstrada66(v: Vida): boolean {
  if (estrada57De(v)?.caso) return true;
  const o = ocupacaoOuNula(v.trabalho.atual?.ocupacaoId ?? '');
  if (o?.trilha === 'estrada') return true;
  if (atletaEmAtividade66(v) || integralFora(v) || v.caminhos.politica?.fase === 'eleito') return false;
  return pesados57(v).length > 0 || (!o && (['C', 'D', 'E'] as const).some(c => temCat57(v, c)));
}
/** As portas de um ofício novo (a agência, a estrada), na procura de trabalho. */
export const portasDeOutroRumo66 = (v: Vida) => !v.justica?.prisao && !atletaEmAtividade66(v);
