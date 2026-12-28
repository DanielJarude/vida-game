/** VIDA 74 · no ano de intercâmbio, as telas falam da cidade e da casa de lá; na volta, das de casa. */
import { describe, expect, it } from 'vitest';
import { carregarMotor } from '../motor';
import { montarDesafio70 } from '../../motor/v70/desafios70';
import { executar, type Acao } from '../../motor/acoes';
import { municipio } from '../../motor/dados/lugares';
import { emCasa } from '../leitura';
import { ondeMora } from '../apresentar';
import { filaAgora64 } from '../v64/fila64';
import { situacaoAtual } from '../jogo/CaminhosDaVida';
import { casaDeFora74, foraAgora74, municipioAgora74 } from '../v71/agora74';

await carregarMotor();

describe('VIDA 74 · onde você está agora', () => {
  it('fora: a cidade, a casa, a escola e o Hoje são os de lá', () => {
    const v = montarDesafio70('junho'), la = foraAgora74(v)!, natal = municipio(v.moradia.municipioId).nome;
    expect(la.cidade).not.toBe(natal);
    expect(municipio(municipioAgora74(v)).nome).toBe(la.cidade);
    expect(casaDeFora74(v).length).toBeGreaterThanOrEqual(2);
    expect(emCasa(v).pessoas.map(p => p.id)).toEqual(casaDeFora74(v).map(p => p.id));
    expect(ondeMora(v)).toContain(la.cidade);
    expect(situacaoAtual(v).find(x => x.id === 'escola')?.detalhe).toContain(la.cidade);
    const ids = filaAgora64(v).map(x => x.id);
    expect(ids).toContain('fora71');
    expect(ids.filter(x => x === 'prova' || x.startsWith('porta:'))).toEqual([]);
  });

  it('de volta: tudo é de casa outra vez', () => {
    const v = executar(montarDesafio70('junho'), { tipo: 'personalizar', op: { o: 'intercambio71', acao: 'voltar' } } as unknown as Acao).vida;
    expect(foraAgora74(v)).toBeUndefined();
    expect(municipioAgora74(v)).toBe(v.moradia.municipioId);
    expect(situacaoAtual(v).find(x => x.id === 'escola')?.rotulo).not.toBe('O ano fora');
  });
});
