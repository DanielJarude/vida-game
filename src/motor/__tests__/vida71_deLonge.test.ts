/** VIDA 71 · a verdade de quem está longe: a casa entregue, os clubes, a fama e a política; e os nomes de empresa por país. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import { disponibilidade, type Acao } from '../acoes';
import { orcamento } from '../sistemas/dinheiro';
import { bloqueioDaEstrada70, semCasa70 } from '../sistemas/estrada70';
import { independencia } from '../sistemas/independencia';
import { nomeDeEmpresa13, nomeDeFundo13, nomesConfundem13, rivaisDe13 } from '../sistemas/empresas13';
import { ofertasDeParticipacao } from '../sistemas/empresas';
import { convites22 } from '../v22/fama/agenda22';
import { impede70 } from '../v70/viagem70';
import { RAIZES_13 } from '../dados/nomes13';
import { capitalDoPais } from '../dados/lugares';
import { RAIZES_FORA71, RAIZES_NEUTRAS71, SO_DAQUI71 } from '../v71/dados/nomesFora71';
import { existePais } from '../mundo/registro';
import { rngDe } from '../rng';
import type { Vida } from '../tipos';
import { ondeMora } from '../../ui/apresentar';
import { emCasa } from '../../ui/leitura';
import { estadoDaSecao67 } from '../../ui/v67/estadoDaSecao67';
import { adulto } from './cenarios';

const op = (o: string, acao: string) => ({ tipo: 'personalizar', op: { o, acao } });
const naEstrada = (v: Vida, casa = 'entregar'): Vida => { v.viagem70 = { desde: v.t, passadas: [], vistos: [], atual: { rota: 'andes', etapa: 1, desde: v.t, casa, quem: [], gente: [], diario: [], caixa: 90_000, anos: 1 } } as never; return v; };
function base(): Vida { const v = adulto(32, { semente: 5, municipioId: 'sao-paulo-sp' }); v.justica = undefined; v.momento = null; v.moradia = { ...v.moradia, tipo: 'aluguel', modeloId: 'apto_2q', aluguel: 2400, imovelId: undefined }; return v; }

describe('a casa entregue', () => {
  it('não há casa nem aluguel até a volta, em nenhuma leitura', () => {
    const v = naEstrada(base());
    expect(semCasa70(v)).toBe(true); expect(ondeMora(v)).toMatch(/sem casa/); expect(emCasa(v).texto).toMatch(/sozinh/);
    expect(independencia(v).palavra).toMatch(/Sem casa/); expect(estadoDaSecao67(v, 'casa')).toMatch(/chaves/); expect(estadoDaSecao67(v, 'cidade')).toMatch(/longe de/);
    expect(orcamento(v).saidas.some(s => /[Aa]luguel/.test(s.rotulo))).toBe(false);
  });
  it('quem continuou pagando ainda tem casa e aluguel', () => {
    const v = naEstrada(base(), 'manter');
    expect(semCasa70(v)).toBe(false); expect(ondeMora(v)).toMatch(/^mora/); expect(orcamento(v).saidas.some(s => /[Aa]luguel/.test(s.rotulo))).toBe(true);
  });
});

describe('o que pede presença', () => {
  const pede: { tipo: string; op?: unknown; oque?: string }[] = [op('torcida40', 'jogo'), op('torcida40', 'entrar'), op('torcida41', 'caravana'), op('carnaval53', 'etapa'), op('armas40', 'treinar'), op('socio41', 'sede'), op('contratos57', 'aparecer'), op('reality70', 'inscrever'), op('partido41', 'coletar_rua'),
    { tipo: 'visibilidade', oque: 'evento' }, { tipo: 'politica', oque: 'filiar' }, { tipo: 'politica', oque: 'candidatura' }, { tipo: 'alianca', oque: 'formar' }];
  const cabe: typeof pede = [op('torcida40', 'sair'), op('carnaval53', 'sair'), op('armas40', 'sair'), op('socio41', 'renunciar'), op('contratos57', 'publicar'), op('contratos57', 'romper'), op('reality70', 'recusar'), op('partido41', 'coletar_redes'),
    { tipo: 'visibilidade', oque: 'entrevista' }, { tipo: 'politica', oque: 'responder' }, { tipo: 'politica', oque: 'deixar' }, { tipo: 'alianca', oque: 'romper' }];
  it('espera a volta na viagem e no intercâmbio; em casa, nada muda', () => {
    const casa = base(), v = naEstrada(base()), fora = base();
    fora.intercambio71 = { feitos: [], atual: { t: fora.t, gente: [], feitas: [] } } as never;
    for (const a of pede) { expect(bloqueioDaEstrada70(casa, a)).toBeUndefined(); expect(bloqueioDaEstrada70(v, a)?.motivo, JSON.stringify(a)).toMatch(/estrada/); expect(bloqueioDaEstrada70(fora, a)?.motivo, JSON.stringify(a)).toMatch(/intercâmbio/); }
    for (const a of cabe) { expect(bloqueioDaEstrada70(v, a), JSON.stringify(a)).toBeUndefined(); expect(bloqueioDaEstrada70(fora, a), JSON.stringify(a)).toBeUndefined(); }
    expect(disponibilidade(v, op('torcida40', 'jogo') as unknown as Acao).grau).toBe('incompativel');
  });
  it('os convites da fama: só os que cabem num telefonema', () => {
    let vistos = 0;
    for (let k = 0; k < 10; k++) {
      const v = base(); v.id = `fama${k}`; v.notoriedade = { valor: 90 } as never;
      naEstrada(v); for (const c of convites22(v)) { vistos++; expect(['jornal', 'podcast', 'radio', 'economica']).toContain(c.tpl); }
    }
    expect(vistos).toBeGreaterThan(0);
  });
  it('com a campanha na rua, não se parte', () => {
    const v = base(); v.caminhos.politica = { fase: 'candidato', campanha: { cargo: 'vereador', tEleicao: v.t + 4 }, historico: [] } as never;
    expect(impede70(v).some(t => /campanha/.test(t))).toBe(true);
  });
});

describe('os nomes de empresa por país', () => {
  const soBR = RAIZES_13.filter(x => !RAIZES_NEUTRAS71.includes(x)).concat(...SO_DAQUI71);
  const gera = (pais: string | undefined, n = 150) => Array.from({ length: n }, (_, k) => nomeDeEmpresa13(rngDe('fora71', pais ?? 'BR', k), (['industria', 'restaurante', 'aerea', 'loja', 'banco', 'energia'] as const)[k % 6], k % 2 ? 'pequeno' : 'grande', [], undefined, pais));
  it('no Brasil, o mesmo de sempre', () => {
    for (let k = 0; k < 60; k++) expect(nomeDeEmpresa13(rngDe('igual', k), 'industria', 'grande', [], 'Lima', 'BR')).toBe(nomeDeEmpresa13(rngDe('igual', k), 'industria', 'grande', [], 'Lima'));
    expect(gera('BR').some(n => /Ipê|Buriti|Cerrado|Araguaia|Jatobá|Sabiá/.test(n))).toBe(true);
  });
  it('lá fora, nenhuma raiz daqui; com lista, palavras de lá', () => {
    for (const pais of [...Object.keys(RAIZES_FORA71), 'XX']) {
      const nomes = gera(pais), deLa = new Set(RAIZES_FORA71[pais] ?? []);
      for (const n of nomes) for (const x of soBR) if (![...deLa].some(y => y.includes(x))) expect(new RegExp(`(^| )${x}( |$)`).test(n), `${pais}: ${n}`).toBe(false);
      if (pais !== 'XX') { expect(existePais(pais), pais).toBe(true); expect(nomes.filter(n => [...deLa].some(x => n.includes(x))).length, pais).toBeGreaterThan(20); }
      expect(new Set(nomes).size, pais).toBeGreaterThan(90);
    }
  });
  it('sem confundir no mesmo contexto, e os fundos também', () => {
    const usados: string[] = []; const r = rngDe('ctx71');
    for (let k = 0; k < 40; k++) usados.push(k % 5 ? nomeDeEmpresa13(r, 'industria', 'grande', usados, undefined, 'JP') : nomeDeFundo13(r, usados, 'JP'));
    for (let i = 0; i < usados.length; i++) for (let j = i + 1; j < usados.length; j++) expect(nomesConfundem13(usados[i], usados[j]), `${usados[i]} × ${usados[j]}`).toBe(false);
  });
  it('a oferta de Lisboa fala de lá; a rival gravada não muda', () => {
    const v = base(); v.moradia.municipioId = capitalDoPais('PT')!.id;
    for (const o of ofertasDeParticipacao(v)) expect(o.nome).not.toMatch(/Ipê|Buriti|Jatobá|Cerrado|Araguaia/);
    const e = { id: 'e1', tipo: 'industria', nome: 'Buriti Alimentos', municipioId: v.moradia.municipioId, corp: { rivais: ['Ipê Industrial'], projetos: [] } } as never;
    expect(rivaisDe13(v, e)).toEqual(['Ipê Industrial']);
  });
});
