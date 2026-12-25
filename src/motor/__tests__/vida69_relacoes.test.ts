/** VIDA 69 · no trisal as duas pessoas são parceria (nunca amante), e na relação aberta o combinado vale. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar69';
import { describe, expect, it } from 'vitest';
import { adulto, comParceiro, pessoaNova } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { parceiro, transacao } from '../nucleo';
import { vincular } from '../pessoas';
import { podeTentar } from '../plausibilidade';
import { interpretar } from '../save';
import { papelDe } from '../sistemas/vinculos';
import { processarTrio, trioDe } from '../sistemas/afetosAdultos';
import { combinadosDe69 } from '../sistemas/combinados69';
import { iniciarCaso, processarRomance } from '../sistemas/romance';
import { rotuloDe } from '../../ui/apresentar';
import { comoEsta, quemE, situacaoAfetiva } from '../../ui/leitura';
import type { Vida } from '../tipos';
import { anoDasRelacoes69, casaDoTrisal69, vinculosDoTrisal69, type OpRelacao69 } from '../v69/relacoes69';

const ac = (op: OpRelacao69): Acao => ({ tipo: 'personalizar', op });
const faz = (v: Vida, op: OpRelacao69) => { const d = disponibilidade(v, ac(op)); expect(podeTentar(d), `${JSON.stringify(op)} ${d.motivo ?? ''}`).toBe(true); return executar(v, ac(op)).vida; };
const base = (acordo: 'aberto' | 'poliamor', trisal: boolean, estagio: 'namoro' | 'saindo' = 'namoro') => transacao(adulto(32, { semente: 90 }), x => {
  x.momento = null; delete x.fila;
  const { p, vin } = comParceiro(x, { estagio: 'namoro', anos: 3 });
  vin.convivio = []; vin.tensao = 5; vin.confianca = 70; vin.romance!.acordo = acordo;
  const b = pessoaNova(x, 31, 'feminino');
  const vb = vincular(x, b, { origem: 'romance', proximidade: 60, convivio: [] });
  vb.confianca = 70; vb.tensao = 5;
  vb.romance = { estagio, tEstagio: x.t - 36, tInicio: x.t - 36, envolvimento: 70, paralelo: true };
  if (trisal) x.trisal = { a: p.id, b: b.id, desde: x.t - 36, harmonia: 60, ciumes: 10, moram: false, financas: 'separadas' };
}).vida;
const TEXTO_DE_AMANTE = /escondid|ninguém mais sabe|poliamor|caso\b|segund[ao]/i;

describe('VIDA 69 · o trisal', () => {
  it('a vida salva antes da 69 abre com os papéis iguais, e nada fala em amante', () => {
    const velho = base('poliamor', true);
    const r = interpretar(JSON.stringify(velho)) as { tipo: string; vida: Vida };
    expect(r.tipo).toBe('ok');
    const v = r.vida, t = trioDe(v)!;
    for (const id of [t.a, t.b]) {
      const p = v.pessoas[id], vin = v.vinculos[id];
      expect(papelDe(p, vin)).toBe('parceiro');
      expect(rotuloDe(v, p, vin)).toMatch(/no trisal$/);
      expect(`${rotuloDe(v, p, vin)} ${quemE(v, p, vin)} ${comoEsta(v, p, vin)}`).not.toMatch(TEXTO_DE_AMANTE);
      expect(podeTentar(disponibilidade(v, { tipo: 'pessoa', pessoaId: id, interacao: 'pedir_casamento' }))).toBe(false);
    }
    expect(parceiro(v)!.p.id).toBe(t.a);
    expect(situacaoAfetiva(v)).toBe(`trisal com ${v.pessoas[t.a].nome} e ${v.pessoas[t.b].nome}`);
  });
  it('as duas pessoas envelhecem como parceria: em oito anos cuidados, ninguém "cansa de ser segredo"', () => {
    const v = transacao(base('poliamor', true), (x, r) => { processarTrio(x); for (let k = 0; k < 8; k++) { x.t += 12; x.anoAtual.acoes = Object.keys(x.vinculos).map(id => `pessoa:x:${id}`); processarRomance(x, r); } }).vida;
    expect(v.biografia.map(e => e.texto).join(' ')).not.toMatch(/só para si|ser segredo/);
  });
  it('cada par tem a sua ação, a casa e o dinheiro mudam, e desfazer tira os papéis', () => {
    let v = transacao(base('poliamor', true), x => { processarTrio(x); for (const id of [x.trisal!.a, x.trisal!.b]) { x.pessoas[id].municipioId = x.moradia.municipioId; x.pessoas[id].renda = 3000; } }).vida;
    const { a, b } = v.trisal!, forca = (x: Vida, id: string) => vinculosDoTrisal69(x).find(y => y.id === id)!.forca;
    const h = forca(v, 'a-b'), f = forca(v, 'eu-b');
    v = faz(v, { o: 'relacao69', acao: 'tempo_deles' }); expect(forca(v, 'a-b')).toBeGreaterThan(h);
    v = faz(v, { o: 'relacao69', acao: 'tempo_com', pessoa: b }); expect(forca(v, 'eu-b')).toBeGreaterThan(f);
    expect(podeTentar(disponibilidade(v, ac({ o: 'relacao69', acao: 'dinheiro', dinheiro: 'igual' })))).toBe(false);
    v = faz(v, { o: 'relacao69', acao: 'casa', casa: 'tres' });
    expect([a, b].every(id => v.vinculos[id].convivio.includes('casa'))).toBe(true);
    v = faz(v, { o: 'relacao69', acao: 'dinheiro', dinheiro: 'igual' });
    const conta = v.financas.conta;
    expect(transacao(v, x => { anoDasRelacoes69(x); }).vida.financas.conta).toBeGreaterThan(conta);
    v = faz(v, { o: 'relacao69', acao: 'casa', casa: 'revezar' });
    expect(casaDoTrisal69(v)).toBe('revezar'); expect(v.trisal!.financas).toBe('separadas');
    v = faz(v, { o: 'relacao69', acao: 'cerimonia' }); expect(v.trisal!.cerimonia69).toBe(v.t);
    v = faz(v, { o: 'relacao69', acao: 'desfazer' });
    expect(trioDe(v)).toBeUndefined(); expect(v.vinculos[b].romance!.trisal).toBeUndefined(); expect(v.vinculos[a].romance!.acordo).toBe('poliamor');
  });
});

describe('VIDA 69 · a relação aberta', () => {
  it('é um casal: quem está de fora aparece dentro do combinado, sem escondido', () => {
    const v = base('aberto', false, 'saindo'), b = Object.values(v.vinculos).find(x => x.romance?.paralelo)!, p = v.pessoas[b.pessoaId];
    expect(`${rotuloDe(v, p, b)} ${quemE(v, p, b)} ${comoEsta(v, p, b)}`).not.toMatch(/escondid|ninguém mais sabe/i);
    const d = faz(v, { o: 'relacao69', acao: 'apresentar', pessoa: p.id });
    expect(podeTentar(disponibilidade(d, ac({ o: 'relacao69', acao: 'apresentar', pessoa: p.id })))).toBe(false);
  });
  it('"amigo em comum não vale": sair com um amigo é quebrar o combinado; sem a regra, não', () => {
    const v = base('aberto', false, 'saindo'), par = parceiro(v)!.p.id;
    const sair = (x: Vida) => transacao(x, y => { const p = pessoaNova(y, 30, 'feminino'); const vin = vincular(y, p, { origem: 'amizade' as never, proximidade: 60, convivio: [] }); vin.estagio = 'amigo'; iniciarCaso(y, p, vin); }).vida;
    expect(sair(v).vinculos[par].confianca).toBe(v.vinculos[par].confianca);
    const c = faz(v, { o: 'relacao69', acao: 'regra', regra: 'conhecidos', vale: false });
    expect(combinadosDe69(c).conhecidos).toBe(false);
    expect(sair(c).vinculos[par].confianca).toBeLessThan(c.vinculos[par].confianca - 15);
    expect(podeTentar(disponibilidade(c, ac({ o: 'relacao69', acao: 'regra', regra: 'casa', vale: true })))).toBe(false);
  });
  it('o casal primeiro: um ano inteiro com outra pessoa é cobrado', () => {
    const v = base('aberto', false, 'saindo'), par = parceiro(v)!.p.id, fora = Object.values(v.vinculos).find(x => x.romance?.paralelo)!.pessoaId;
    const d = transacao(v, x => { x.anoAtual.acoes = [`pessoa:a:${fora}`, `pessoa:b:${fora}`]; anoDasRelacoes69(x); }).vida;
    expect(d.vinculos[par].tensao).toBeGreaterThan(v.vinculos[par].tensao);
  });
});
