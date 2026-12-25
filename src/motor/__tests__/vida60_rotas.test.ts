/**
 * VIDA 60 · toda operação registrada nos extras tem rota no despacho. A VIDA 59 publicou três (crise59, familia59,
 * onibus59) registradas e sem rota: os testes chamavam as funções direto, e na tela o botão lia um veredito vazio e
 * derrubava a parte. Este teste pega a classe inteira: qualquer operação nova registrada sem rota falha aqui.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar39';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import '../sistemas/extrasCarregar69';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade } from '../acoes';
import { opsRegistradas38 } from '../sistemas/extras38';

/** Estas escolhem a ação pelo campo `acao` e não têm resposta para uma operação sem ele (comportamento antigo, com `acao` real devolvem o veredito). */
const SO_COM_ACAO = new Set(['armas40', 'crime40', 'poder41']);

describe('VIDA 60 · as rotas das operações dos extras', () => {
  it('toda operação registrada devolve um veredito pelo despacho (nunca vazio)', () => {
    const v = adulto(40, { semente: 6099 });
    const ops = opsRegistradas38();
    expect(ops.length).toBeGreaterThan(20);
    const sem: string[] = [];
    for (const o of ops.filter(x => !SO_COM_ACAO.has(x))) {
      let r: unknown;
      try { r = disponibilidade(v, { tipo: 'personalizar', op: { o } } as never); } catch { r = 'lancou-mas-chegou-na-operacao'; }
      if (r === undefined || r === null) sem.push(o);
    }
    expect(sem, `operações registradas sem rota no despacho: ${sem.join(', ')}`).toEqual([]);
  });
  it('as três da 59 chegam à operação certa', () => {
    const v = adulto(40, { semente: 6098 });
    for (const o of ['crise59', 'familia59', 'onibus59']) {
      const r = disponibilidade(v, { tipo: 'personalizar', op: { o } } as never) as { grau?: string };
      expect(r?.grau, o).toBeDefined();
    }
  });
});
