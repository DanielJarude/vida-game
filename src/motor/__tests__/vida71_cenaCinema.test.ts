/**
 * VIDA 71 · a carreira de quem atua e de quem dirige: os defeitos que o usuário sentiu ("meio fracas e bugadas"), cada um com
 * o caso que o mostrava.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar71';
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { disponibilidade, executar, type Acao } from '../acoes';
import { criarRng } from '../rng';
import { idade as idadeDe, transacao } from '../nucleo';
import { anoDe } from '../tempo';
import type { ItemCurriculo, Vida } from '../tipos';
import { emprego, umAno, vidaEm } from './palco71';
import { garantirFrente } from '../sistemas/frentes';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { casasDoTipo, haNovela, premioDaTela, tiposDoPorte } from '../sistemas/midias71';
import { degrauPorPrestigio, descricaoDoContrato, emProducao, novaProposta } from '../sistemas/audiovisual';
import { tituloNovo } from '../sistemas/producoes';
import { art42De, datasDoAno42, fazerData42 } from '../v42/arte/arte42';
import { anoDaArte42 } from '../v42/arte/arteOps42';
import { obra53De } from '../v53/arte/obra53';
import { acoesDoTrabalho } from '../sistemas/profissao';

beforeAll(async () => { await carregarMundo(); });

const P = (oque: string, valor?: string) => ({ tipo: 'perseguir', oque, valor } as unknown as Acao);
const OP = (op: Record<string, unknown>) => ({ tipo: 'personalizar', op } as unknown as Acao);
const em = (v: Vida, f: (x: Vida) => void) => transacao(v, x => { f(x); }).vida;
function pronta(v: Vida, oc: string, h = 72): Vida {
  return em(v, x => {
    x.momento = null;
    const f = garantirFrente(x, 'teatro'); f.habilidade = h; f.interesse = 80; f.meses = 72;
    emprego(x, oc);
    x.financas.conta = 90_000;
  });
}
const ator = (anos: number, pais: string, ano: number, s: number, h = 72) => pronta(vidaEm(anos, pais, ano, s), 'ator', h);
const assinar = (v: Vida, tipo: ItemCurriculo['tipo'], porte: 0 | 1 | 2 | 3, papel = 'protagonista'): Vida => {
  let id = '';
  v = em(v, x => { id = novaProposta(x, { tipo, porte, papel, casa: casasDoTipo(x, tipo)[0], titulo: tituloNovo(x, tipo, `t${porte}`) }).id; });
  return executar(v, P('aceitar_contrato', id)).vida;
};

describe('VIDA 71 · atuar: só o que existe na época e no país', () => {
  it('não há plataforma em 1984, novela na França nem série antes da televisão', () => {
    const br84 = ator(24, 'BR', 1984, 11), fr31 = ator(24, 'FR', 1931, 12), us96 = ator(24, 'US', 1996, 13), hoje = ator(24, 'BR', 2024, 14);
    for (const v of [br84, fr31, us96]) for (const p of [0, 1, 2, 3]) for (const t of tiposDoPorte(v, p)) expect(casasDoTipo(v, t).join()).not.toMatch(/streaming/);
    expect(haNovela(br84)).toBe(true);
    expect([0, 1, 2, 3].flatMap(p => tiposDoPorte(us96, p))).not.toContain('novela');
    expect([0, 1, 2, 3].flatMap(p => tiposDoPorte(fr31, p)).filter(t => t === 'serie' || t === 'novela')).toEqual([]);
    expect(casasDoTipo(hoje, 'serie').join()).toMatch(/streaming/);
    expect(premioDaTela(br84)).not.toMatch(/streaming/);
    for (let k = 0; k < 40; k++) expect(tituloNovo(br84, 'publicidade', `k${k}`)).not.toMatch(/digital|celular|aplicativo/);
  });

  it('os testes do ano mudam de ano para ano e respeitam a época', () => {
    let v = ator(24, 'FR', 1931, 15);
    const vistos = new Set<string>();
    v = em(v, x => { for (let k = 0; k < 6; k++) { for (const d of datasDoAno42(x, 'cena', anoDe(x.t))) { vistos.add(d.titulo); expect(d.titulo).not.toMatch(/TV|novela|plataforma|celular/); } x.t += 12; } });
    expect(vistos.size).toBeGreaterThanOrEqual(9);
    expect(disponibilidade(v, P('edital')).grau).toBe('impossivel');
  });
});

describe('VIDA 71 · o papel, do contrato à estreia', () => {
  it('assinar põe as datas da produção na agenda do ano; elas não pagam bilheteria e contam na recepção', () => {
    let v = ator(26, 'BR', 2010, 21);
    v = em(v, x => { art42De(x); });
    v = assinar(v, 'filme', 2);
    const c = emProducao(v)[0];
    const x = v.c42!.art!;
    expect(x.datas.filter(d => d.id.includes(`_${c.id}_`)).map(d => d.tipo)).toEqual(['mesa_leitura', 'cena_dificil', 'estreia', 'fim']);
    const conta = v.financas.conta;
    v = em(v, y => { fazerData42(y, y.c42!.art!, y.c42!.art!.datas.find(d => d.tipo === 'mesa_leitura')!.id, 'propor'); });
    expect(v.financas.conta).toBe(conta);
    expect(v.c42!.art!.av![c.id]).toBeDefined();
  });

  it('a preparação inteira cabe no tempo da produção, e a produção acabada não deixa o papel aberto', () => {
    let v = assinar(ator(26, 'BR', 2010, 22), 'teatro', 1);
    v = executar(v, OP({ o: 'arte42', acao: 'comecar', tipo: 'papel' })).vida;
    for (const escolha of ['metodo', 'propor', 'entrevistas']) {
      expect(disponibilidade(v, OP({ o: 'arte42', acao: 'etapa', escolha })).grau).toBe('permitido');
      v = executar(v, OP({ o: 'arte42', acao: 'etapa', escolha })).vida;
    }
    expect(v.c42!.art!.projeto).toBeUndefined();
    expect(Object.values(v.c42!.art!.av!)[0].critica).toBeGreaterThan(0.05);
    let w = assinar(ator(26, 'BR', 2010, 23), 'teatro', 1);
    w = executar(w, OP({ o: 'arte42', acao: 'comecar', tipo: 'papel' })).vida;
    w = umAno(executar(w, OP({ o: 'arte42', acao: 'etapa', escolha: 'metodo' })).vida);
    expect(w.c42!.art!.projeto).toBeUndefined();
  });

  it('o cachê entra no extrato e no ano de trabalho, uma vez', () => {
    let v = assinar(ator(26, 'BR', 2010, 24), 'filme', 1);
    const c = emProducao(v)[0];
    v = umAno(v);
    const anos = v.caminhos.audiovisual!.anos71!;
    expect(anos.reduce((s, a) => s + a.bruto, 0)).toBeGreaterThanOrEqual(c.bruto);
    const linhas = [v.financas.extrato, v.financas.extratoAberto].flatMap(e => e?.linhas ?? []).filter(l => l.rotulo === 'Cachês de cena');
    expect(linhas.length).toBe(1);
    expect(linhas[0].conta).toBeGreaterThanOrEqual(c.bruto - c.comissao - c.despesas);
  });

  it('quem o público consagrou sobe sem precisar de prêmio (a régua pedia 4 numa nota até 3)', () => {
    let subiu = 0;
    for (let k = 0; k < 160 && !subiu; k++) {
      const v = em(ator(40, 'BR', 2010, 25, 90), x => {
        x.id = `${x.id}-${k}`; x.trabalho.atual!.tInicio = x.t - 180;
        x.notoriedade = { valor: 60, pico: 60, fonte: 'arte', t: x.t };
        x.caminhos.curriculo = Array.from({ length: 14 }, (_, i) => ({ t: x.t - i * 8, tipo: 'novela' as const, titulo: `Obra ${i}`, papel: 'protagonista', repercussao: 2 as const, publico: 3 as const }));
        if (degrauPorPrestigio(x)) subiu++;
      });
      void v;
    }
    expect(subiu).toBe(1);
  });

  it('o contrato fixo com a emissora paga todo ano', () => {
    let v = em(ator(30, 'BR', 1990, 26), x => { const a = art42De(x)!; a.contrato = { tipo: 'emissora', nome: 'uma emissora de TV (contrato fixo de elenco)', desde: anoDe(x.t) - 1, ate: anoDe(x.t) + 2, royalties: 0.3, controle: 0.5, adiantamento: 20000, fixo: 24000 }; });
    const antes = v.financas.conta;
    v = em(v, x => { x.c42!.art!.datas = []; anoDaArte42(x); });
    expect(v.financas.conta - antes).toBe(24000);
  });

  it('a remontagem é da mesma peça, com a mesma história e a mesma personagem; e a casa vem contraída ("do teatro")', () => {
    em(ator(30, 'BR', 2010, 27), x => {
      const um = novaProposta(x, { tipo: 'teatro', porte: 2, papel: 'protagonista', casa: 'o teatro municipal', titulo: 'Mar de Dentro' });
      const dois = novaProposta(x, { tipo: 'teatro', porte: 2, papel: 'protagonista', casa: 'o teatro municipal', titulo: 'Mar de Dentro — remontagem', continuacaoDe: um.id });
      expect([dois.genero, dois.sinopse, dois.personagem]).toEqual([um.genero, um.sinopse, um.personagem]);
      expect(descricaoDoContrato(um)).toMatch(/, do teatro municipal$/);
    });
  });

  it('fora do Brasil não há escola de samba nem Rota 116, e a história não se repete em dez propostas', () => {
    em(ator(30, 'US', 1996, 28), x => {
      const ss: string[] = [];
      for (let k = 0; k < 30; k++) { const c = novaProposta(x, { tipo: k % 2 ? 'teatro' : 'filme', porte: 2, papel: 'protagonista', casa: 'uma produtora de cinema', titulo: tituloNovo(x, k % 2 ? 'teatro' : 'filme', `s${k}`) }); expect(`${c.titulo} ${c.sinopse}`).not.toMatch(/samba|116|Farinha|café perdem/); ss.push(c.sinopse!); }
      expect(new Set(ss.slice(0, 10)).size).toBe(10);
    });
  });

  it('quem está à volta tem o papel no gênero do nome', () => {
    for (let s = 0; s < 6; s++) {
      const v = ator(26, 'BR', 2010, 60 + s);
      const g = art42De(structuredClone(v))!.grupo;
      expect(g.some(p => /^(o diretor|a diretora)$/.test(p.papel))).toBe(true);
      expect(g.some(p => (v.eu.genero === 'feminino' ? /^a atriz da mesma/ : /^o ator da mesma/).test(p.papel))).toBe(true);
    }
  });
});

describe('VIDA 71 · dirigir', () => {
  const diretor = (s: number, ano = 2010) => pronta(vidaEm(30, 'BR', ano, s), 'diretor_cinema', 70);
  const op = (acao: string, mais: Record<string, unknown>) => OP({ o: 'obra53', acao, ...mais });

  it('o edital recusado não paga; o aprovado vira verba do filme, e só o cachê vai para a conta', () => {
    let sim = 0, nao = 0;
    for (let s = 0; s < 30 && !(sim && nao); s++) {
      let v = em(diretor(31), x => { x.id = `${x.id}-${s}`; });
      v = executar(v, op('comecar', { tipo: 'filme' })).vida;
      v = executar(v, op('etapa', { escolha: 'proprio' })).vida;
      const antes = v.financas.conta;
      v = executar(v, op('etapa', { escolha: 'edital' })).vida;
      const p = v.obra53!.projeto!;
      if (p.recusas) { nao++; expect(v.financas.conta).toBe(antes); expect(p.verba ?? 0).toBe(0); }
      else { sim++; expect(p.verba!).toBeGreaterThan(0); expect(v.financas.conta - antes).toBeLessThan(p.verba! * 0.2); }
    }
    expect(sim).toBeGreaterThan(0); expect(nao).toBeGreaterThan(0);
  });

  it('trocar de trabalho não apaga o filme em curso, e os direitos continuam', () => {
    let v = executar(diretor(32), op('comecar', { tipo: 'filme' })).vida;
    const titulo = v.obra53!.projeto!.titulo;
    v = em(v, x => {
      x.obra53!.feitos.push({ titulo: 'O recado', tipo: 'filme', ano: anoDe(x.t) - 1, resultado: 'sucesso', texto: 'ok', renda: 2, ate: anoDe(x.t) + 2 });
      contratar(x, criarRng(5), ocupacao('escritor'), 'teste'); obra53De(x);
    });
    expect(v.obra53!.perfil).toBe('escrita');
    v = umAno(v);
    const linhas = [v.financas.extrato, v.financas.extratoAberto].flatMap(e => e?.linhas ?? []);
    expect(linhas.some(l => l.rotulo === 'Direitos: O recado' && l.conta > 0)).toBe(true);
    v = em(v, x => { contratar(x, criarRng(6), ocupacao('diretor_cinema'), 'teste'); obra53De(x); });
    expect(v.obra53!.projeto!.titulo).toBe(titulo);
    expect((v.passado55?.obras ?? []).filter(o => o.oc === 'diretor_cinema').length).toBe(0);
  });

  it('os títulos não se repetem na carreira, e o filme entra no currículo', () => {
    let v = diretor(33, 1955);
    for (let f = 0; f < 7; f++) {
      v = em(v, x => { x.financas.conta = 900_000; obra53De(x)!.etapasNoAno = 0; });
      v = executar(v, op('comecar', { tipo: 'filme' })).vida;
      for (const escolha of ['proprio', 'bolso', 'novos', 'cortar', 'enxuta', 'festival']) { v = em(v, x => { x.obra53!.etapasNoAno = 0; }); v = executar(v, op('etapa', { escolha })).vida; }
    }
    const ts = v.obra53!.feitos.map(x => x.titulo);
    expect(ts.length).toBe(7);
    expect(new Set(ts).size).toBe(7);
    expect(v.caminhos.curriculo!.filter(x => x.papel === 'direção').length).toBe(7);
  });

  it('com filme andando ou recente, o trabalho não "mingua até acabar"', () => {
    for (let s = 0; s < 6; s++) {
      let v = em(diretor(40 + s, s % 2 ? 1954 : 2003), x => { x.trabalho.atual!.desempenho = 20; });
      for (let k = 0; k < 8; k++) { v = em(v, x => { if (!x.obra53?.projeto) x.obra53 = undefined; obra53De(x); x.financas.conta = 90_000; }); if (!v.obra53!.projeto) v = executar(v, op('comecar', { tipo: 'filme' })).vida; v = umAno(v); if (idadeDe(v) >= 60) break; expect(v.trabalho.atual?.ocupacaoId, `semente ${s}, ano ${k}`).toBe('diretor_cinema'); }
    }
  });

  it('quem dirige não recebe as ações de quem toca, nem de freguesia', () => {
    const v = diretor(34);
    const a = acoesDoTrabalho(v, disponibilidade);
    const ids = [...a.agora, ...a.mais].map(x => x.id);
    for (const id of ['lancar', 'estrada', 'pequeno', 'preco_baixo', 'estrutura']) expect(ids).not.toContain(id);
  });
});
