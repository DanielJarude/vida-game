/** VIDA 71 · o nome da série e o aprendiz, conforme o ano (só no Brasil de época): o save não muda, só o que se lê. */
import { describe, expect, it } from 'vitest';
import { oportunidadesAbertas } from '../sistemas/mercados';
import { artigoSerie, rotuloEscolaridade, rotuloSerie } from '../sistemas/escola';
import { educacaoDaVida, entrarNaVida } from '../mundo/vida';
import { regrasDaVida } from '../mundo/regras';
import { textoDaEpoca } from '../eras/base/anacronismos';
import { descricaoDaRotina, modeloRotina, nomeDaRotina } from '../sistemas/rotinas';
import type { EscolaBasica, Vida } from '../tipos';
import { jovem71 } from './vida71_jovemAjuda';

const em = (ano: number): Vida => { const v = jovem71(14, { semente: ano, era: true, ano: ano - 14, municipioId: 'sao-paulo-sp', classe: 'media' }); entrarNaVida(v); return v; };
const serie = (etapa: EscolaBasica['etapa'], n: number) => rotuloSerie({ etapa, serie: n, rede: 'publica', desempenho: 60, reprovacoes: 0 } as EscolaBasica);

describe('A escola e o aprendiz de cada época', () => {
  it('primário e ginásio, 1º grau, fundamental: cada ano com o seu nome', () => {
    const casos: [number, string, string, string][] = [
      [1926, '3º ano primário', '3º ano do ginásio', '1º ano do curso preparatório'], [1938, '3º ano primário', '3º ano do ginásio', '1º ano do curso complementar'],
      [1945, '3º ano primário', '3ª série do ginásio', '1ª série do colegial'], [1965, '3º ano primário', '3ª série do ginásio', '1ª série do colegial'],
      [1980, '2ª série do 1º grau', '7ª série do 1º grau', '1ª série do 2º grau'], [2002, '2ª série do fundamental', '7ª série do fundamental', '1ª série do ensino médio'],
      [2015, '3º ano do fundamental', '8º ano do fundamental', '1ª série do ensino médio']
    ];
    for (const [ano, a, b, m] of casos) {
      const v = em(ano), ed = educacaoDaVida(v);
      expect([serie('fundamental1', 3), serie('fundamental2', 8), serie('medio', 1)], String(ano)).toEqual([a, b, m]);
      if (ano < 1997) expect(`${ed.fundamental.nome} ${ed.medio.nome} ${rotuloEscolaridade(v, 'fundamental_incompleto')}`).not.toMatch(/fundamental|ensino médio/);
    }
    expect([artigoSerie('3ª série do ginásio'), artigoSerie('3º ano primário'), artigoSerie('classe de alfabetização')]).toEqual(['a', 'o', 'a']);
  }, 400000);
  it('vida contemporânea: os nomes de sempre', () => {
    entrarNaVida(jovem71(14, { semente: 3 }));
    expect([serie('fundamental1', 1), serie('fundamental2', 8), serie('medio', 2)]).toEqual(['1º ano do fundamental', '8º ano do fundamental', '2ª série do ensino médio']);
  }, 400000);
  it('o programa de aprendiz começa depois da lei de 2000, e a vaga que um save antigo guardou some', () => {
    const vaga = { id: 'x', tipo: 'aprendiz', ocupacaoId: 'jovem_aprendiz', titulo: 'Jovem aprendiz', texto: '-', meses: 12 };
    for (const [ano, ha] of [[1926, false], [1965, false], [2000, false], [2005, true]] as const) {
      const v = em(ano); v.trabalho.atual = undefined;
      v.caminhos.oportunidades = [{ ...vaga, tInicio: v.t, tFim: v.t + 12 } as never];
      expect(!!regrasDaVida(v).trabalho.aprendiz, String(ano)).toBe(ha);
      expect(oportunidadesAbertas(v).length, String(ano)).toBe(ha ? 1 : 0);
    }
    expect(regrasDaVida(jovem71(14, { semente: 3 })).trabalho.aprendiz?.nome).toBe('jovem aprendiz');
  }, 400000);
  it('textos do Hoje e das atividades: objetos do tempo em 1926, e a vida de hoje fica igual', () => {
    const v = em(1926), h = jovem71(14, { semente: 3 });
    const x = modeloRotina('clube_ciencias')!, z = modeloRotina('xadrez')!;
    expect(nomeDaRotina(v, x)).toBe('Clube de ciências'); expect(descricaoDaRotina(v, z)).not.toMatch(/online/);
    expect(textoDaEpoca(v, 'A excursão ao planetário.')).toBe('A excursão ao museu.');
    expect(textoDaEpoca(v, 'Em casa: o tênis. A resposta é sua.')).toBe('Em casa: o sapato. A resposta é sua.');
    entrarNaVida(h); expect(nomeDaRotina(h, x)).toBe('Clube de ciências e robótica'); expect(descricaoDaRotina(h, z)).toMatch(/online/);
    expect(regrasDaVida(v).direcao.nome).toBe('carteira de motorista'); entrarNaVida(h); expect(regrasDaVida(h).direcao.nome).toBe('CNH');
  });
});
