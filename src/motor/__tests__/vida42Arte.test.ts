/** VIDA 42 · o artista a fundo (as datas, o projeto em etapas, o grupo, o contrato) e a mesa da carreira. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { viver } from './ajuda';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { garantirFrente } from '../sistemas/frentes';
import { audiovisual } from '../sistemas/audiovisual';
import { art42De, datasDoAno42 } from '../v42/arte/arte42';
import { ETAPAS42, opcoesDaEtapa42 } from '../v42/arte/projeto42';
import { garantirMesa42, gerarMesa42, MODELOS42 } from '../v42/mesa42';
import { ano42, anoTemporada42 } from '../v42/comum42';
import type { Dominio, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

function artista(oc: string, d: Dominio, semente = 4211, idade = 30): Vida {
  return transacao(adulto(idade, { semente, genero: 'feminino', municipioId: 'sao-paulo-sp' }), x => {
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: 82, interesse: 95, meses: 120, auge: 90 });
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    contratar(x, criarRng(semente), ocupacao(oc), 'convite');
    x.financas.conta = 500000;
  }).vida;
}

describe('VIDA 42 · o artista', () => {
  it('música: cinco datas na ordem; o ano sem decidir é simulado e vira livro', () => {
    let v = artista('musico_profissional', 'musica');
    const x = art42De(v)!;
    expect(x.linguagem).toBe('musica');
    expect(x.datas).toHaveLength(5);
    expect(x.grupo.length).toBeGreaterThanOrEqual(4);
    expect(podeTentar(disponibilidade(v, P({ o: 'arte42', acao: 'data', id: x.datas[2].id, escolha: 'sucessos' })))).toBe(false);
    for (const d of x.datas.slice(0, 2)) v = executar(v, P({ o: 'arte42', acao: 'data', id: d.id, escolha: 'novas' })).vida;
    expect(art42De(v)!.datas.filter(d => d.feito)).toHaveLength(2);
    const ano = art42De(v)!.ano;
    v = viver(v, 1);
    const l = v.c42!.art!.livro.find(y => y.ano === ano && y.linhas.length);
    expect(l?.linhas).toHaveLength(5);
    expect(l!.linhas.filter(y => /sem você decidir/.test(y.resultado))).toHaveLength(3);
  });

  it('o álbum em etapas: duas por ano, com escolhas da época; na última, a obra sai', () => {
    let v = artista('musico_profissional', 'musica', 4212);
    v = executar(v, P({ o: 'arte42', acao: 'comecar', tipo: 'album', titulo: 'Teste' })).vida;
    expect(art42De(v)!.projeto?.titulo).toBe('Teste');
    const n = ETAPAS42.album.length;
    let feitas = 0;
    for (let ano = 0; ano < 4 && feitas < n; ano++) {
      for (let k = 0; k < 2 && feitas < n; k++) {
        const ops = opcoesDaEtapa42('album', feitas, ano42(v));
        const a = P({ o: 'arte42', acao: 'etapa', escolha: ops[0].id });
        expect(podeTentar(disponibilidade(v, a))).toBe(true);
        v = executar(v, a).vida;
        feitas++;
      }
      if (feitas < n) {
        const ops = opcoesDaEtapa42('album', feitas, ano42(v));
        expect(podeTentar(disponibilidade(v, P({ o: 'arte42', acao: 'etapa', escolha: ops[0].id })))).toBe(false);
        v = viver(v, 1);
      }
    }
    const x = art42De(v)!;
    expect(x.projeto).toBeUndefined();
    expect(x.projetos[x.projetos.length - 1]?.recepcao).toBeGreaterThanOrEqual(0);
    expect((v.caminhos.obras ?? []).some(o => o.titulo === 'Teste')).toBe(true);
  });

  it('escrita e dança: as datas da época (Flip, Joinville) e o grupo certo', () => {
    const e = artista('escritor', 'escrita', 4213);
    const xe = art42De(e)!;
    expect(xe.linguagem).toBe('escrita');
    // VIDA 53 (0.3): as datas do meio entram em rodízio — a Flip vem em algum dos próximos anos, não em todos.
    const em4 = (v: typeof e, ling: 'escrita' | 'danca', re: RegExp) => [0, 1, 2, 3].some(k => datasDoAno42(v, ling, ano42(v) + k).some(d => re.test(d.titulo)));
    if (ano42(e) >= 2003) expect(em4(e, 'escrita', /Flip/)).toBe(true);
    expect(xe.grupo.some(p => /editora/.test(p.papel))).toBe(true);
    const b = artista('bailarino', 'danca', 4214, 24);
    const xb = art42De(b)!;
    expect(xb.linguagem).toBe('danca');
    expect(em4(b, 'danca', /Joinville/)).toBe(true);
  });

  it('atuação: o teste bom vira proposta de verdade no audiovisual', () => {
    let achou = false;
    for (let s = 0; s < 12 && !achou; s++) {
      let v = artista('ator', 'teatro', 4220 + s);
      const x = art42De(v)!;
      expect(x.linguagem).toBe('cena');
      const antes = audiovisual(v).contratos.filter(c => c.status === 'proposta').length;
      for (const d of x.datas) v = executar(v, P({ o: 'arte42', acao: 'data', id: d.id, escolha: 'preparar' })).vida;
      if (audiovisual(v).contratos.filter(c => c.status === 'proposta').length > antes) achou = true;
    }
    expect(achou).toBe(true);
  });
});

describe('VIDA 42 · a mesa da carreira', () => {
  it('chegam assuntos; responder aplica e sai da mesa; o ano fecha o que ficou', () => {
    let v = artista('musico_profissional', 'musica', 4230);
    v = transacao(v, x => garantirMesa42(x)).vida;
    const m = v.c42!.mesa;
    expect(m.length).toBeGreaterThanOrEqual(2);
    const s = m[0];
    const a = P({ o: 'mesa42', acao: 'responder', id: s.id, resposta: s.opcoes[0].id });
    expect(podeTentar(disponibilidade(v, a))).toBe(true);
    v = executar(v, a).vida;
    expect(v.c42!.mesa.some(y => y.id === s.id)).toBe(false);
    const restantes = v.c42!.mesa.map(y => y.id);
    v = viver(v, 1);
    expect(v.c42!.mesa.some(y => restantes.includes(y.id))).toBe(false);
    expect(v.c42!.art!.livro.some(l => /sem resposta/.test(l.resumo)) || !restantes.length).toBe(true);
  });

  it('a torcida pede a renovação (ídolo) e protesta no CT (vaiado)', () => {
    const ids = MODELOS42.map(m => m.id);
    expect(ids).toContain('torcida_renovacao');
    expect(ids).toContain('torcida_protesto');
    expect(MODELOS42.filter(m => m.area === 'esporte').length).toBeGreaterThanOrEqual(18);
    expect(MODELOS42.filter(m => m.area === 'arte').length).toBeGreaterThanOrEqual(18);
  });

  it('o contrato da mesa muda o artista: adiantamento e casa', () => {
    let v = artista('musico_profissional', 'musica', 4231);
    v = transacao(v, x => {
      x.trabalho.atual!.clientela = 55;
      art42De(x);
      const c = x.c42!;
      const ano = anoTemporada42(x);
      c.mesa = []; c.arcos = {};
      c.vistos = Object.fromEntries(MODELOS42.filter(m => m.id !== 'contrato').map(m => [m.id, ano]));
      gerarMesa42(x);
    }).vida;
    const s = v.c42!.mesa.find(y => y.modelo === 'contrato')!;
    expect(s).toBeTruthy();
    const conta = v.financas.conta;
    v = executar(v, P({ o: 'mesa42', acao: 'responder', id: s.id, resposta: 'assinar' })).vida;
    expect(v.c42!.art!.contrato).toBeTruthy();
    expect(v.financas.conta).toBeGreaterThan(conta);
  });
});
