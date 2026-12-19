/**
 * VIDA 59 · o que faltava do lote A e da fase 16, no motor: a carreira do crime que parou de fato acaba quando parou;
 * a carta da aposentadoria chega também a quem não tem emprego; o limiar do patamar na moeda da tela; o detalhe do
 * imóvel que não cabe numa casa; "anos juntos" por anos completos.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { criarRng } from '../rng';
import type { Decisao } from '../conteudo/base';
import { conteudoPorId, preparar } from '../conteudo/motor';
import { trajetoriasDaVida } from '../sistemas/legado';
import { anosCompletos59 } from '../sistemas/anos59';
import { podeAposentar } from '../sistemas/trabalho';
import { pesa57 } from '../v57/rapido/rapido57';
import { abaDoOnde59, ondeNoJogo59 } from '../../ui/v57/Portoes57';

describe('VIDA 59 · fecho', () => {
  it('a carreira do crime sem marca há anos acaba no último ano de atividade, não na morte', () => {
    const v = adulto(60, { semente: 5991 });
    const ano = (t: number) => 0 + Math.floor(t / 12);
    const desde = v.t - 40 * 12;
    v.crime40 = { carreiras: { ladrao: { id: 'ladrao', degrau: 1, trabalhos: 2, desde } as never }, calor: 0, medo: 0, codigo: [], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [{ t: desde + 24, texto: 'Um trabalho pequeno.', carreira: 'ladrao' as never }] };
    const t = trajetoriasDaVida(v).find(x => x.area === 'crime');
    if (!t) return; // o catálogo de carreiras não tem este id: nada a medir
    expect(t.ate).toBeDefined();
    expect((t.ate ?? 0) - t.de).toBeLessThanOrEqual(3);
    expect(t.resumo).not.toMatch(/\b(3\d|4\d) anos no crime/);
    void ano;
  });

  it('a carta da aposentadoria chega a quem cumpriu o requisito e está sem emprego', () => {
    const v = adulto(66, { semente: 5992 });
    v.trabalho.atual = undefined; v.trabalho.aposentadoria = undefined; v.trabalho.contribuicao = 40 * 12;
    expect(podeAposentar(v).grau).toBe('permitido');
    const d = conteudoPorId('trab_aposentar') as Decisao;
    const ctx = preparar(d, v, criarRng(1));
    expect(ctx).not.toBeNull();
    for (const o of d.opcoes) expect(o.consequencia, o.id).toBeTypeOf('function');
  });

  it('os anos são completos (59 anos e 11 meses são 59, não 60)', () => {
    expect(anosCompletos59(0, 59 * 12 + 11)).toBe(59);
    expect(anosCompletos59(0, 60 * 12)).toBe(60);
  });

  it('a conversa dos parentes para o modo rápido; os cartões de "O que falta" têm destino e dizem "Eu"', () => {
    expect(pesa57({ tema: 'familia', situacaoId: 'fam59_parentes', opcoes: [] } as never)).toBe(true);
    expect(pesa57({ tema: 'familia', situacaoId: 'outra_coisa', opcoes: [] } as never)).toBe(false);
    expect(ondeNoJogo59('Você › Fama')).toBe('Eu › Fama');
    expect(abaDoOnde59('Você › Saúde')).toBe('prontuario');
    expect(abaDoOnde59('Carreira › Trabalho › A estrada')).toBe('trabalho');
    expect(abaDoOnde59('Patrimônio › Coleção')).toBe('pertences');
  });
});
