/**
 * VIDA 54 · a torcida: a sede com salas (cada uma com ações de efeito real), as marcas no desenho (o mosaico, a faixa, o
 * bandeirão, a bateria, a camisa), o samba (a ala, a escola de São Paulo e o desfile) e o peso na política do clube.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar54';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { marcasVisiveis54, type Torcida40 } from '../sistemas/torcida40';
import { ACOES_SEDE54, desfile54 } from '../v54/torcida/torcida54';
import { MarcasArquibancada54 } from '../../ui/v54/Torcida54';
import type { Vida } from '../tipos';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function membro(cargo = 3, ano = 2016, cidade = 'sao-paulo-sp'): Vida {
  const v = noAno(adulto(30, { semente: 54, municipioId: cidade }), ano);
  v.financas.conta = 900000;
  const w = executar(v, P({ o: 'torcida40', acao: 'entrar', clube: 'Corinthians' })).vida;
  w.torcida40!.cargo = cargo;
  if (cargo === 5) w.torcida40!.gestao = { caixa: 400000, socios: 9000, humor: 55, diretoria: 0, desde: 2010 } as Torcida40['gestao'];
  return w;
}
const sala = (v: Vida, id: string) => executar(v, P({ o: 'torcida54', acao: 'sala', id })).vida;
const pode = (v: Vida, id: string) => podeTentar(disponibilidade(v, P({ o: 'torcida54', acao: 'sala', id })));

describe('VIDA 54 · a torcida', () => {
  it('cada sala da sede tem o que fazer (antes, nenhuma tinha)', () => {
    for (const s of ['quadra', 'deposito', 'loja', 'diretoria']) expect(ACOES_SEDE54.filter(a => a.sala === s).length, s).toBeGreaterThanOrEqual(2);
    const v = membro(0);
    expect(pode(v, 'ensaio_aberto')).toBe(true);
    expect(pode(v, 'balcao')).toBe(true);
    expect(pode(v, 'bandeirao')).toBe(false);
  });

  it('as ações aparecem no desenho: a faixa, o bandeirão, a camisa; uma vez por ano', () => {
    let v = membro(3);
    const rep = v.torcida40!.reputacao;
    v = sala(sala(sala(v, 'faixa'), 'bandeirao'), 'camisa');
    const ms = marcasVisiveis54(v.torcida40!, v.t).map(m => m.tipo);
    expect(ms).toEqual(expect.arrayContaining(['faixa', 'bandeirao', 'camisa']));
    expect(v.torcida40!.reputacao).toBeGreaterThan(rep);
    expect(pode(v, 'faixa')).toBe(false);
    const html = renderToStaticMarkup(createElement('svg', null, createElement(MarcasArquibancada54, { t: v.torcida40!, agora: v.t })));
    expect(html).toContain('data-marcas54="faixa bandeirao camisa"');
    // Três anos depois, a faixa já saiu do alambrado; o bandeirão ainda não.
    const tarde = marcasVisiveis54(v.torcida40!, v.t + 30).map(m => m.tipo);
    expect(tarde).toContain('bandeirao');
    expect(tarde).not.toContain('faixa');
  });

  it('o mosaico do clássico vira desenho (certo ou torto); as folhas preparadas ajudam', () => {
    let certos = 0;
    for (let s = 0; s < 16; s++) {
      let v = membro(3, 2000 + s);
      v = sala(sala(v, 'folhas'), 'faixa');
      v = executar(v, P({ o: 'torcida404', acao: 'mosaico' })).vida;
      const ms = marcasVisiveis54(v.torcida40!, v.t).map(m => m.tipo);
      expect(ms.some(m => m === 'mosaico' || m === 'mosaico_torto')).toBe(true);
      if (ms.includes('mosaico')) certos++;
    }
    expect(certos).toBeGreaterThanOrEqual(10);
  });

  it('o samba: a escola da torcida é coisa de São Paulo (desde os anos 1970); em outra cidade, a ala; o desfile mexe no grupo', () => {
    const rio = membro(5, 2016, 'rio-de-janeiro-rj');
    expect(pode(rio, 'fundar_escola')).toBe(false);
    expect(pode(rio, 'ala_samba')).toBe(true);
    expect(pode(membro(5, 1970), 'fundar_escola')).toBe(false);
    let v = sala(membro(5), 'fundar_escola');
    const s = v.torcida40!.t54!.samba!;
    expect(s.tipo).toBe('escola');
    expect(s.grupo).toBe(2);
    v = sala(v, 'ensaio_carnaval');
    expect(marcasVisiveis54(v.torcida40!, v.t).map(m => m.tipo)).toContain('carro');
    desfile54(v, v.torcida40!);
    expect(v.torcida40!.t54!.samba!.ultimo?.colocacao).toBeGreaterThanOrEqual(1);
  });

  it('o clube: apoiar a oposição tira força da situação no conselho e esfria a relação com a diretoria', () => {
    let v = membro(5);
    v = executar(v, P({ o: 'socio41', acao: 'associar', clube: 'Corinthians', pais: 'BR' })).vida;
    const antes = v.socio41!.situacao;
    const dir = v.torcida40!.gestao!.diretoria;
    v = sala(v, 'apoiar_oposicao');
    expect(v.socio41!.situacao).toBeLessThan(antes);
    expect(v.torcida40!.gestao!.diretoria).toBeLessThan(dir);
    expect(pode(v, 'apoiar_situacao')).toBe(false);
    const p = v.socio41!.prestigio;
    v = sala(v, 'assembleia');
    expect(v.socio41!.prestigio).toBeGreaterThan(p);
    expect(marcasVisiveis54(v.torcida40!, v.t).map(m => m.tipo)).toContain('bancada');
  });
});
