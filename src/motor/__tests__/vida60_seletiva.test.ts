/**
 * VIDA 60 · a seletiva de cada esporte fala do esporte (antes, fora do futebol, o texto era um só: "dezenas de atletas,
 * cronômetro na mão dos técnicos", "dar tudo na última volta" — para vôlei, luta, basquete...).
 */
import '../sistemas/extrasCarregar38';
import { describe, expect, it } from 'vitest';
import type { Dominio } from '../tipos';
import { ETAPAS_PENEIRA, falaDoTreinador, type Aspecto } from '../sistemas/peneira';
import { roteiroDaSeletiva60 } from '../sistemas/roteiroSeletiva60';

const ESPORTES: Dominio[] = ['volei', 'basquete', 'natacao', 'atletismo', 'lutas', 'tenis', 'futsal'];
const DE_CADA: Record<string, RegExp> = {
  volei: /rede|saque|levantamento/i, basquete: /arremesso|garrafão|drible/i, natacao: /piscina|raia|braçada/i,
  atletismo: /pista|largada|passada/i, lutas: /tatame|guarda|golpe|rola/i, tenis: /saibro|saque|raquete|quadra/i, futsal: /quadra de futsal|espaço pequeno|toque/i
};
const GENERICO = /Dezenas de atletas, cronômetro na mão|a bateria de testes técnicos|Dar tudo na última volta|A prova final\. O corpo já sente o dia inteiro; os técnicos se aproximam da pista/i;

describe('a seletiva de cada esporte', () => {
  it('cada esporte tem a sua cena de começo e de fim, e nenhuma é a genérica de antes', () => {
    const vistas = new Set<string>();
    for (const d of ESPORTES) {
      const comeco = ETAPAS_PENEIRA[0].texto(d, 'Goiânia');
      const fim = ETAPAS_PENEIRA[1].texto(d, 'Goiânia');
      expect(comeco, d).toMatch(DE_CADA[d]);
      expect(comeco + fim, d).not.toMatch(GENERICO);
      expect(comeco.startsWith('Goiânia,'), d).toBe(true);
      vistas.add(comeco);
      vistas.add(fim);
    }
    expect(vistas.size).toBe(ESPORTES.length * 2);
  });
  it('as abordagens de cada esporte são do esporte, e as ids da etapa seguem as mesmas', () => {
    for (const d of ESPORTES) for (const etapa of ETAPAS_PENEIRA) {
      const textos = etapa.opcoes.map(o => o.texto(d));
      expect(new Set(textos).size, d).toBe(textos.length);
    }
    // O nadador não "pede a bola" e a lutadora não "chama o jogo".
    for (const d of ['natacao', 'atletismo', 'lutas'] as Dominio[]) for (const o of ETAPAS_PENEIRA[1].opcoes) expect(o.texto(d), d).not.toMatch(/\bbola\b/i);
  });
  it('o futebol continua com a peneira de sempre', () => {
    expect(roteiroDaSeletiva60('futebol')).toBeUndefined();
    expect(ETAPAS_PENEIRA[0].texto('futebol', 'Goiânia')).toMatch(/Duzentos garotos de colete/);
    expect(ETAPAS_PENEIRA[1].opcoes[1].texto('futebol')).toBe('Pedir a bola e chamar o jogo');
  });
  it('a fala do treinador cita o que é do esporte, em cada aspecto', () => {
    const ASPECTOS: Aspecto[] = ['tecnica', 'fisico', 'leitura', 'nervos'];
    for (const d of ESPORTES) for (const forte of ASPECTOS) for (const fraco of ASPECTOS.filter(x => x !== forte)) {
      const fala = falaDoTreinador(d, { passou: false, perto: false, forte, fraco, falta: fraco, pontos: 0 });
      expect(fala, `${d} ${forte}/${fraco}`).not.toMatch(/undefined/);
      if (['natacao', 'atletismo', 'lutas'].includes(d)) expect(fala, `${d}: ${fala}`).not.toMatch(/\bbolas?\b/i);
    }
    expect(falaDoTreinador('natacao', { passou: true, perto: false, forte: 'tecnica', fraco: 'nervos', falta: 'nervos', pontos: 1 })).toMatch(/braçada/);
    expect(falaDoTreinador('volei', { passou: true, perto: false, forte: 'tecnica', fraco: 'nervos', falta: 'nervos', pontos: 1 })).toMatch(/saque/);
  });
  it('cada roteiro tem tudo preenchido (sem texto vazio)', () => {
    for (const d of ESPORTES) {
      const r = roteiroDaSeletiva60(d)!;
      for (const t of [r.comeco('X'), r.fim, r.adulto.comeco, r.adulto.fim, r.lista.passou, r.lista.naoPassou, r.lista.volta, r.concorrencia, r.viu, ...Object.values(r.opcoesComeco), ...Object.values(r.opcoesFim), ...Object.values(r.elogio), ...Object.values(r.critica)]) expect(t.length, d).toBeGreaterThan(10);
    }
  });
});
