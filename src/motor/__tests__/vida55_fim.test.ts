/** VIDA 55 · bloco 1: a tela final conta a vida que foi vivida (itens 35, 36, 50, 60, 68, 89, 100, 102, 105, 117, 123). */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar53';
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova, viverAte } from './ajuda';
import { criarRng } from '../rng';
import { anoDe } from '../tempo';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { executar, type Acao } from '../acoes';
import { trajetoriasDaVida } from '../sistemas/legado';
import { retrospectiva } from '../sistemas/retrospectiva';
import { oficioDaVida55 } from '../v55/legado/legado55';
import { filhosDaVida55, herancaDoFim, oQueFicou, partilhar } from '../sistemas/sucessao';
import { obra53De } from '../v53/arte/obra53';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); });
function adulto(s: number, alvo = 45): Vida {
  let k = 0, v = viverAte(nova({ semente: 5500 + s, genero: 'feminino', municipioId: 'rio-de-janeiro-rj' } as never), alvo);
  while (v.morte) v = viverAte(nova({ semente: 5900 + s + ++k, genero: 'feminino', municipioId: 'rio-de-janeiro-rj' } as never), alvo);
  v.momento = null; v.trabalho.historico = []; v.trabalho.atual = undefined as never;
  return v;
}
const ofi = (v: Vida) => oficioDaVida55(v, trajetoriasDaVida(v));

describe('VIDA 55 · a tela final', () => {
  it('trinta anos de bicho não viram "nunca teve emprego" — nem depois de largar', () => {
    const v = adulto(1);
    v.crime40 = { carreiras: { bicheiro: { id: 'bicheiro', degrau: 1, rep: 45, trabalhos: 40, desde: v.t - 28 * 12 } }, calor: 0, medo: 0, codigo: [], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [] } as never;
    expect(ofi(v)).toMatch(/gerente/);
    expect(retrospectiva(v).join(' ')).toMatch(/gerente/);
    const w = executar(v, { tipo: 'personalizar', op: { o: 'crime40', acao: 'parar', carreira: 'bicheiro' } } as unknown as Acao).vida;
    expect(w.crime40!.carreiras.bicheiro).toBeUndefined();
    expect(trajetoriasDaVida(w).find(t => t.id === 'crime:bicheiro')?.resumo).toMatch(/gerente/);
  });

  it('a escola de samba e a torcida aparecem no que marcou', () => {
    const v = adulto(2); const a = anoDe(v.t);
    v.carnaval53 = { escola: 'Unidos do Morro da Fé', cidade: 'rio', grupo: 2, cargo: 'puxador', desde: a - 20, tentativas: {}, livro: [], historico: Array.from({ length: 20 }, (_, k) => ({ ano: a - 20 + k, grupo: 2, colocacao: 14 - (k % 5), nota: 85, texto: '' })) };
    expect(retrospectiva(v).join(' ')).toMatch(/Unidos do Morro da Fé.*puxadora/);
  });

  it('trocar de ofício não apaga os livros', () => {
    const v = adulto(3);
    contratar(v, criarRng(1), ocupacao('escritor'));
    const x = obra53De(v)!;
    x.feitos.push({ titulo: 'A casa do fim da rua', tipo: 'livro', ano: 2010, resultado: 'sucesso', texto: 'x' }, { titulo: 'As cartas que não mandei', tipo: 'livro', ano: 2012, resultado: 'morno', texto: 'x' });
    contratar(v, criarRng(2), ocupacao('fotografo'));
    obra53De(v);
    expect(v.obra53!.oc).toBe('fotografo');
    expect(trajetoriasDaVida(v).find(t => t.area === 'escrita' && t.id.startsWith('obra55'))?.resumo).toMatch(/2 livros.*A casa do fim da rua/);
  });

  it('quem presidiu o país é lembrada como presidenta', () => {
    const v = adulto(4);
    v.caminhos.politica = { tInicio: v.t - 300, fase: 'encerrada', origem: 'decisao', historico: [{ cargo: 'deputado_estadual', t: v.t - 280, resultado: 'eleito' }, { cargo: 'presidente', t: v.t - 100, resultado: 'eleito' }], partidos: [] } as never;
    v.trabalho.historico = [{ ocupacaoId: 'escritor', empregador: 'x', tInicio: v.t - 290, tFim: v.t - 110, motivo: '' } as never];
    expect(ofi(v)).toMatch(/president/);
  });

  it('a herança mostrada é a da partilha, e o filho morto tem nome', () => {
    const v = adulto(5);
    v.financas.conta = 300_000; v.morte = { t: v.t, causa: 'infarto' } as never;
    const h = herancaDoFim(v), p = partilhar(v);
    expect(h.liquido).toBe(p.liquido);
    expect(h.partes.map(x => x.pessoaId).sort()).toEqual(p.quinhoes.filter(q => q.valor > 0).map(q => q.pessoaId).sort());
    for (const k of Object.keys(v.vinculos)) if (v.vinculos[k].parentesco === 'filho') delete v.vinculos[k];
    const alguem = Object.values(v.pessoas).find(q => !q.especie)!;
    v.pessoas.elza = { ...alguem, id: 'elza', nome: 'Elza', genero: 'feminino', vivo: false, tMorte: v.t - 60 };
    v.vinculos.elza = { ...Object.values(v.vinculos)[0], pessoaId: 'elza', parentesco: 'filho', romance: undefined } as never;
    expect(filhosDaVida55(v).texto).toBe(`Teve uma filha, Elza (morreu em ${anoDe(v.t - 60)})`);
    expect(oQueFicou(v).join(' ')).not.toMatch(/filh/);
  });
});
