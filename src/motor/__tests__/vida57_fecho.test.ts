/**
 * VIDA 57 · fechamento: o que a conferência das fontes mudou (o visto da China) e a tela final contando o que é novo.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import type { Vida } from '../tipos';
import { destino57 } from '../dados57/destinos57';
import { pedeVisto57 } from '../v57/viagem/viagem57';
import { emNumeros57 } from '../v57/fim/ficou57';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const noAno = (v: Vida, ano: number) => com(v, x => { const i = x.t - x.eu.tNasc; x.t = ano * 12; x.eu.tNasc = x.t - i; });

describe('VIDA 57 · fechamento', () => {
  it('a China pede visto até 2024 e dispensa de 2025 em diante; os Estados Unidos seguem pedindo', () => {
    const v = adulto(30, { semente: 5790, municipioId: 'campinas-sp' });
    const pequim = destino57('as_pequim')!;
    expect(pequim.pais).toBe('CN');
    expect(pedeVisto57(noAno(v, 2010), pequim)).toBe(true);
    expect(pedeVisto57(noAno(v, 2024), pequim)).toBe(true);
    expect(pedeVisto57(noAno(v, 2025), pequim)).toBe(false);
    expect(pedeVisto57(noAno(v, 2040), pequim)).toBe(false);
    const eua = { ...pequim, pais: 'US' };
    expect(pedeVisto57(noAno(v, 2010), eua)).toBe(true);
    expect(pedeVisto57(noAno(v, 2040), eua)).toBe(true);
  });

  it('a tela final conta o que os sistemas novos deixaram, e só o que a vida tem', () => {
    const v = adulto(70, { semente: 5791 });
    expect(emNumeros57(com(v, x => { x.estrada57 = undefined; x.viagem57 = undefined; x.contratos57 = undefined; x.jogos57 = undefined; x.familia57 = undefined; x.velhice57 = undefined; x.fe57 = undefined; x.cidade57 = undefined; x.saude57 = undefined; }))).toEqual([]);
    const filho = Object.keys(v.pessoas)[0];
    const cheia = com(v, x => {
      x.estrada57 = { veiculos: [{ id: 'a', modelo: 'toco', anoFab: 2000, tCompra: 0, km: 412300, pneus: 50, motor: 50, kmRevisao: 0, tRevisao: 0 }], ano: 2020, meses: 0 } as never;
      x.viagem57 = { ultima: {}, voltar: { br_noronha: true }, vistos: {}, feitas: 7 };
      x.familia57 = { testamento: { t: 0, versoes: 3, modelo: 'igual', decisoes: {} as never }, cuidador: { filho, t: 0 } };
      x.velhice57 = { rotina: ['horta'], anos: { horta: 9, clube: 2 } };
      x.fe57 = { anos: 22, anosDeServico: 6 };
      x.cidade57 = { marcas: [{ id: 'm', tipo: 'loja', nome: 'Padaria Lima', municipioId: 'recife-pe', de: 1990 }] };
      x.saude57 = { sequelas: [{ id: 'coluna', parte: 'coluna', t: 0 }] };
    });
    const linhas = emNumeros57(cheia);
    expect(linhas).toEqual([
      'Na estrada: um veículo de trabalho na garagem, com 412.300 km rodados.',
      'Fez 7 viagens e ficou com vontade de voltar a um lugar.',
      'Deixou testamento em cartório, mudado 2 vezes.',
      `Na velhice, ${cheia.pessoas[filho].nome} veio cuidar.`,
      'Os dias da aposentadoria: 9 anos de "A horta".',
      'Frequentou a mesma comunidade de fé por 22 anos, 6 deles servindo.',
      'Deixou marca em Recife, PE: Padaria Lima.',
      'Carregou uma sequela de lesão pelo resto da vida.'
    ]);
    expect(emNumeros57(com(v, x => { x.familia57 = { ninguemVeio: 2050 }; x.estrada57 = undefined; x.viagem57 = undefined; x.velhice57 = undefined; x.fe57 = undefined; x.cidade57 = undefined; x.saude57 = undefined; x.contratos57 = undefined; x.jogos57 = undefined; }))).toEqual(['Na velhice, nenhum filho veio cuidar.']);
  });
});
