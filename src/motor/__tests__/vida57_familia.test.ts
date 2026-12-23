/**
 * VIDA 57 · fases 13 e 14 (a família): o filho adulto numa ficha só, o pedido que é lembrado, o filho que decide cuidar
 * ou não, a disputa da herança que muda a partilha, e o testamento que a morte cumpre.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto, comFilho } from './cenarios';
import { viver } from './ajuda';
import { idadePessoa, transacao } from '../nucleo';
import { anoDe } from '../tempo';
import type { Acao } from '../acoes';
import { disponibilidade, executar } from '../acoes';
import type { Vida } from '../tipos';
import { herancaDoFim, partilhar } from '../sistemas/sucessao';
import { faseDoDescendente } from '../sistemas/filhos';
import { casoDaFamilia57, chanceDeCuidar57, decisoesDoTestamento57, dispFamilia57, fichaDoFilho57, filhosAdultos57, testamento57De, testamentoEmPalavras57, viradaDaFamilia57 } from '../v57/familia/familia57';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'familia57', ...op } } as unknown as Acao);
const virar = (v: Vida, anos = 1) => { let x = v; for (let k = 0; k < anos; k++) x = com(x, y => { y.t += 12; viradaDaFamilia57(y); }); return x; };
/** Uma vida de `i` anos com dois filhos adultos fora de casa (o primeiro sem trabalho) e `conta` em dinheiro. */
// VIDA 66: a mesma vida serve a vários casos; vive-se uma vez e copia-se (viver 300 vezes a mesma levava mais de 40 minutos).
const vividas = new Map<string, { v: Vida; a: string; b: string }>();
function familia(semente: number, i = 60, conta = 400000): { v: Vida; a: string; b: string } {
  const k = `${semente}:${i}:${conta}`;
  if (!vividas.has(k)) vividas.set(k, viverFamilia(semente, i, conta));
  return structuredClone(vividas.get(k)!);
}
function viverFamilia(semente: number, i: number, conta: number): { v: Vida; a: string; b: string } {
  let a = '', b = '';
  // Chegar vivo aos 84 ou 88 é raro (nenhuma em 120 vidas chegou aos 88): vive até os 70 e recua o nascimento.
  const v = com(adulto(Math.min(i, 70), { semente }), x => {
    if (i > 70) x.eu.tNasc -= (i - 70) * 12;
    x.financas.conta = conta; x.financas.negativado = false; x.momento = null; x.familia57 = undefined;
    for (const id of Object.keys(x.vinculos)) if (x.vinculos[id].parentesco === 'filho' || x.vinculos[id].romance) { delete x.vinculos[id]; }
    const fa = comFilho(x, 32, { casa: false }); const fb = comFilho(x, 29, { casa: false, genero: 'feminino' });
    fa.p.ocupacao = 'desempregado'; fa.p.renda = 0; fa.vin.proximidade = 65; fa.vin.tensao = 5;
    fb.p.ocupacao = 'professora'; fb.p.renda = 4200; fb.vin.proximidade = 65; fb.vin.tensao = 5;
    a = fa.p.id; b = fb.p.id;
  });
  return { v, a, b };
}

describe('VIDA 57 · o filho adulto numa ficha só', () => {
  it('a ficha diz o que faz, onde mora, com quem vive e os filhos; a idade é a mesma de toda leitura', () => {
    const { v, a, b } = familia(5901);
    const fa = fichaDoFilho57(v, v.pessoas[a]), fb = fichaDoFilho57(v, v.pessoas[b]);
    expect(fa).toMatchObject({ idade: 32, oQueFaz: 'Desempregado', ondeMora: 'Mora na mesma cidade que você', comQuem: 'Vive sozinho', netos: [], lembra: [] });
    expect(fb).toMatchObject({ idade: 29, oQueFaz: 'Professora', comQuem: 'Vive sozinha' });
    for (const id of [a, b]) { expect(fichaDoFilho57(v, v.pessoas[id]).idade).toBe(idadePessoa(v, v.pessoas[id])); expect(faseDoDescendente(v, v.pessoas[id])).toBeTruthy(); }
    // Um ano depois, as duas leituras andam juntas.
    const depois = com(v, x => { x.t += 12; });
    expect(fichaDoFilho57(depois, depois.pessoas[a]).idade).toBe(33);
    expect(idadePessoa(depois, depois.pessoas[a])).toBe(33);
    expect(filhosAdultos57(v).map(f => f.id)).toEqual([a, b]);
    // Em outra cidade, com par e com filho.
    const longe = com(v, x => { x.pessoas[b].municipioId = 'curitiba-pr'; const neto = comFilho(x, 4, { casa: false }); x.vinculos[neto.p.id].parentesco = 'neto'; neto.p.genitores = [b]; });
    const f = fichaDoFilho57(longe, longe.pessoas[b]);
    expect(f.ondeMora).toBe('Mora em Curitiba');
    expect(f.netos).toMatchObject([{ idade: 4 }]);
  });
});

describe('VIDA 57 · o pedido de ajuda', () => {
  it('o filho que precisa pede; o sim custa o que disse e fica na memória dele', () => {
    const { v, a } = familia(5910);
    const aberto = virar(v, 2);
    const m = casoDaFamilia57(aberto)!;
    expect(m.filho).toBe(a);
    expect(['dinheiro', 'voltar']).toContain(m.tipo);
    for (const s of m.saidas) expect(s.efeito.length).toBeGreaterThan(20);
    const pedido = com(aberto, x => { x.familia57!.caso = { tipo: 'dinheiro', filho: a, t: x.t, valor: 12000 }; });
    expect(casoDaFamilia57(pedido)!.texto).toMatch(/Pede R\$\s?12\.000/);
    const sim = executar(pedido, P({ acao: 'caso', saida: 'sim' })).vida;
    expect(sim.financas.conta).toBe(pedido.financas.conta - 12000);
    expect(sim.vinculos[a].proximidade).toBe(pedido.vinculos[a].proximidade + 8);
    expect(sim.familia57!.memoria![a]).toMatchObject({ atendidos: [{ tipo: 'dinheiro', ano: anoDe(pedido.t) }], negados: [] });
    expect(fichaDoFilho57(sim, sim.pessoas[a]).lembra).toEqual([`Você ajudou em ${anoDe(pedido.t)} (dinheiro).`]);
    const metade = executar(pedido, P({ acao: 'caso', saida: 'metade' })).vida;
    expect(metade.financas.conta).toBe(pedido.financas.conta - 6000);
    expect(metade.familia57!.memoria?.[a]?.atendidos ?? []).toEqual([]);
    const pobre = com(pedido, x => { x.financas.conta = 500; });
    expect(disponibilidade(pobre, P({ acao: 'caso', saida: 'sim' })).grau).toBe('requisito');
    expect(disponibilidade(pobre, P({ acao: 'caso', saida: 'nao' })).grau).toBe('permitido');
    expect(dispFamilia57(v, { o: 'familia57', acao: 'caso', saida: 'sim' }).grau).toBe('impossivel');
  });

  it('o pedido negado é lembrado: muda a relação na hora, fica na ficha e pesa trinta anos depois', () => {
    const { v, a, b } = familia(5911, 50);
    const pedido = com(v, x => { x.familia57 = { caso: { tipo: 'voltar', filho: a, t: x.t } }; });
    const nao = executar(pedido, P({ acao: 'caso', saida: 'nao' })).vida;
    expect(nao.vinculos[a].proximidade).toBe(55);
    expect(nao.vinculos[a].tensao).toBe(17);
    expect(nao.biografia.some(e => /pediu a volta para casa, e você disse que não\./.test(e.texto))).toBe(true);
    const ano = anoDe(pedido.t);
    const muitoDepois = com(nao, x => { x.t += 30 * 12; });
    expect(fichaDoFilho57(muitoDepois, muitoDepois.pessoas[a]).lembra).toEqual([`Você negou em ${ano} (a volta para casa).`]);
    const comMagoa = chanceDeCuidar57(muitoDepois, muitoDepois.pessoas[a]), sem = chanceDeCuidar57(muitoDepois, muitoDepois.pessoas[b]);
    expect(comMagoa.pesa.join(' ')).toMatch(new RegExp(`o que você negou \\(${ano}\\)`));
    expect(sem.chance - comMagoa.chance).toBeGreaterThan(0.25);
    // Abrir a casa: o filho volta a morar com você.
    const sim = executar(pedido, P({ acao: 'caso', saida: 'sim' })).vida;
    expect(sim.vinculos[a].convivio).toContain('casa');
    expect(fichaDoFilho57(sim, sim.pessoas[a])).toMatchObject({ ondeMora: 'Mora com você', comQuem: 'Na sua casa' });
  });

  it('um pedido a cada três anos, e o pedido sem resposta por dois anos vence como sem resposta (VIDA 58: não como um não seu)', () => {
    const { v, a } = familia(5912, 50);
    let x = v; const anos: number[] = [];
    for (let k = 0; k < 14; k++) {
      x = virar(x);
      const m = casoDaFamilia57(x);
      if (m && x.familia57!.caso!.t === x.t) { if (m.tipo !== 'heranca' && m.tipo !== 'contestacao') anos.push(anoDe(x.t)); x = executar(x, P({ acao: 'caso', saida: m.saidas[m.saidas.length - 1].id })).vida; }
    }
    expect(anos.length).toBeGreaterThanOrEqual(3);
    for (let k = 1; k < anos.length; k++) expect(anos[k] - anos[k - 1]).toBeGreaterThanOrEqual(3);
    const largado = virar(com(v, y => { y.familia57 = { caso: { tipo: 'dinheiro', filho: a, t: y.t, valor: 5000 }, proximo: 9999 }; }), 2);
    expect(largado.familia57!.caso).toBeUndefined();
    expect(largado.familia57!.memoria![a].semResposta).toMatchObject([{ tipo: 'dinheiro' }]);
    expect(largado.familia57!.memoria![a].negados).toEqual([]);
    expect(largado.biografia.some(e => /pediu dinheiro e ficou sem resposta/.test(e.texto))).toBe(true);
  });
});

describe('VIDA 57 · o filho também cuida', () => {
  const velho = (id: string, ajudou: boolean) => {
    const { v, a, b } = familia(5920, 74);
    return { a, b, v: com(v, x => {
      x.id = id; x.corpo.saude = 30;
      x.familia57 = { proximo: 9999, memoria: { [a]: ajudou ? { atendidos: [{ tipo: 'dinheiro', ano: 2040 }, { tipo: 'voltar', ano: 2044 }], negados: [] } : { atendidos: [], negados: [{ tipo: 'dinheiro', ano: 2040 }, { tipo: 'voltar', ano: 2044 }] }, [b]: ajudou ? { atendidos: [{ tipo: 'neto', ano: 2046 }], negados: [] } : { atendidos: [], negados: [{ tipo: 'neto', ano: 2046 }] } } };
    }) };
  };
  it('quem ajudou em vida é cuidado muito mais vezes do que quem negou (150 vidas de cada), e a história diz o que pesou', () => {
    let comAjuda = 0, comNegativa = 0;
    for (let s = 0; s < 150; s++) {
      const bom = virar(velho(`bom${s}`, true).v), ruim = virar(velho(`ruim${s}`, false).v);
      if (bom.familia57!.cuidador) { comAjuda++; expect(bom.biografia.some(e => /veio para perto cuidar de você\. Pesou a ajuda que você deu/.test(e.texto))).toBe(true); expect(bom.pessoas[bom.familia57!.cuidador.filho].municipioId).toBe(bom.moradia.municipioId); }
      if (ruim.familia57!.cuidador) comNegativa++;
      else { expect(ruim.familia57!.ninguemVeio).toBe(anoDe(ruim.t)); expect(ruim.biografia.some(e => /nenhum dos filhos veio para perto\. Para .*, pesou o que você negou/.test(e.texto))).toBe(true); }
    }
    console.log(`[VIDA 57 · família] saúde fraca aos 75: um filho veio em ${comAjuda} de 150 (quem ajudou) e em ${comNegativa} de 150 (quem negou)`);
    // A conta: quem ajudou, 97% e 77% de chance por filho; quem negou, 10% e 30% (um dos dois vem em 37% das vidas).
    expect(comAjuda).toBeGreaterThan(120);
    expect(comNegativa).toBeLessThan(75);
    expect(comAjuda).toBeGreaterThan(comNegativa * 1.8);
  }, 900000);

  it('com o filho por perto, a saúde e o humor seguram um pouco a cada ano; a ficha diz desde quando', () => {
    const { v, a } = velho('cuida', true);
    const com1 = com(v, x => { x.familia57!.cuidador = { filho: a, t: x.t }; x.mente.felicidade = 50; });
    const depois = virar(com1);
    expect(depois.corpo.saude).toBe(32);
    expect(depois.mente.felicidade).toBe(52);
    expect(fichaDoFilho57(depois, depois.pessoas[a]).lembra.join(' ')).toMatch(/Cuida de você desde \d{4}\./);
    // Com a saúde boa, ninguém é chamado.
    const saudavel = virar(com(velho('ok', true).v, x => { x.corpo.saude = 70; }));
    expect(saudavel.familia57!.cuidador).toBeUndefined();
    expect(saudavel.familia57!.ninguemVeio).toBeUndefined();
  });
});

describe('VIDA 57 · a herança e o testamento', () => {
  it('a disputa da herança muda a partilha: favorecer um filho leva a parte disponível para ele', () => {
    const { v, a, b } = familia(5930, 66);
    const antes = partilhar(v);
    const qa0 = antes.quinhoes.find(q => q.pessoaId === a)!.valor, qb0 = antes.quinhoes.find(q => q.pessoaId === b)!.valor;
    expect(Math.abs(qa0 - qb0)).toBeLessThanOrEqual(1);
    const conversa = com(v, x => { x.familia57 = { caso: { tipo: 'heranca', filho: a, t: x.t, motivo: 'Teste puxou o assunto' } }; });
    expect(casoDaFamilia57(conversa)!.saidas.map(s => s.id)).toEqual(['igual', 'favorecer', 'reuniao', 'calar']);
    expect(casoDaFamilia57(conversa)!.saidas[1].efeito).toMatch(/50% da herança/);
    const fav = executar(conversa, P({ acao: 'caso', saida: 'favorecer' })).vida;
    expect(testamento57De(fav)).toMatchObject({ modelo: 'favorecer', versoes: 1, decisoes: { disponivel: [{ pessoaId: a, fracao: 1 }] } });
    expect(fav.vinculos[b].tensao).toBe(conversa.vinculos[b].tensao + 15);
    const depois = partilhar(fav, decisoesDoTestamento57(fav));
    const qa = depois.quinhoes.find(q => q.pessoaId === a)!.valor, qb = depois.quinhoes.find(q => q.pessoaId === b)!.valor;
    // Metade é dos dois por lei; a outra metade vai inteira para o favorecido: três quartos contra um quarto.
    expect(qa / (qa + qb)).toBeCloseTo(0.75, 2);
    expect(qa + qb).toBeCloseTo(qa0 + qb0, -1);
    expect(testamentoEmPalavras57(fav)).toMatch(/A parte de que a lei deixa dispor vai para .*; o resto, por igual\./);
    // Por igual: o testamento existe e a conta é a da lei. Reunir a família não escreve nada.
    const igual = executar(conversa, P({ acao: 'caso', saida: 'igual' })).vida;
    expect(partilhar(igual, decisoesDoTestamento57(igual)).quinhoes.find(q => q.pessoaId === a)!.valor).toBeCloseTo(qa0, 0);
    expect(testamento57De(executar(conversa, P({ acao: 'caso', saida: 'reuniao' })).vida)).toBeUndefined();
  });

  it('quem ficou de fora contesta um ano depois; refazer por igual desfaz o favorecimento', () => {
    const { v, a, b } = familia(5931, 66);
    const fav = executar(v, P({ acao: 'testamento', modelo: 'favorecer', pessoaId: a })).vida;
    expect(fav.financas.conta).toBe(v.financas.conta - 1200);
    expect(fav.vinculos[b].tensao).toBe(20);
    const depois = virar(com(fav, x => { x.familia57!.proximo = 9999; x.familia57!.herancaVista = anoDe(x.t); }));
    const m = casoDaFamilia57(depois)!;
    expect(m).toMatchObject({ tipo: 'contestacao', filho: b });
    const refez = executar(depois, P({ acao: 'caso', saida: 'igual' })).vida;
    expect(testamento57De(refez)).toMatchObject({ modelo: 'igual', versoes: 2, contestado: anoDe(depois.t) });
    expect(refez.vinculos[b].tensao).toBe(depois.vinculos[b].tensao - 10);
    const manteve = executar(depois, P({ acao: 'caso', saida: 'manter' })).vida;
    expect(testamento57De(manteve)).toMatchObject({ modelo: 'favorecer', contestado: anoDe(depois.t) });
    expect(manteve.vinculos[b].proximidade).toBe(depois.vinculos[b].proximidade - 12);
    // Uma contestação por versão.
    expect(casoDaFamilia57(virar(manteve, 2))?.tipo).not.toBe('contestacao');
  });

  it('escrever, mudar, deixar para uma causa, pôr a carta, rasgar', () => {
    const { v, a } = familia(5932, 66);
    expect(testamentoEmPalavras57(v)).toMatch(/^Sem testamento/);
    expect(disponibilidade(v, P({ acao: 'carta', carta: 'pedido' })).grau).toBe('requisito');
    const igual = executar(v, P({ acao: 'testamento', modelo: 'igual' })).vida;
    expect(testamentoEmPalavras57(igual)).toMatch(/^Testamento de \d{4}\. Tudo por igual entre os herdeiros\.$/);
    const causa = executar(igual, P({ acao: 'testamento', modelo: 'causa', destino: 'educacao', fracao: 0.5 })).vida;
    expect(testamento57De(causa)).toMatchObject({ versoes: 2, modelo: 'causa' });
    const p = partilhar(causa, decisoesDoTestamento57(causa));
    expect(p.doacao!.valor).toBeCloseTo(p.disponivel * 0.5, -1);
    expect(p.quinhoes.find(q => q.pessoaId === a)!.valor).toBeLessThan(partilhar(v).quinhoes.find(q => q.pessoaId === a)!.valor);
    const carta = executar(causa, P({ acao: 'carta', carta: 'pedido' })).vida;
    expect(testamento57De(carta)!.carta).toMatch(/não briguem por causa disto/);
    expect(testamentoEmPalavras57(carta)).toMatch(/\(2ª versão\)\. 50% da parte .* Com carta\.$/);
    const rasgou = executar(carta, P({ acao: 'rasgar' })).vida;
    expect(testamento57De(rasgou)).toBeUndefined();
    expect(decisoesDoTestamento57(rasgou)).toBeUndefined();
    expect(disponibilidade(com(v, x => { x.financas.conta = 300; }), P({ acao: 'testamento', modelo: 'igual' })).grau).toBe('requisito');
    expect(disponibilidade(v, P({ acao: 'testamento', modelo: 'favorecer', pessoaId: 'ninguem' })).grau).toBe('impossivel');
    expect(disponibilidade(v, P({ acao: 'testamento', modelo: 'causa', destino: 'inventada' })).grau).toBe('impossivel');
  });

  it('a morte cumpre o testamento: a tela final abre com o que estava no papel', () => {
    let cumpridos = 0;
    for (let s = 5940; s < 5952 && cumpridos < 3; s++) {
      const { v: v0, a, b } = familia(5940, 84);
      // Cada vida com a sua sorte (o sorteio do ano parte do id da vida).
      const v = com(v0, y => { y.id = `testamento${s}`; });
      let x = executar(v, P({ acao: 'testamento', modelo: 'favorecer', pessoaId: a })).vida;
      for (let k = 0; k < 16 && !x.morte; k++) x = viver(x, 1);
      // O favorecido que morre antes sai do papel: a partilha volta à lei.
      if (x.morte && !x.pessoas[a].vivo) { expect(x.morte.decisoes).toEqual({ disponivel: [] }); continue; }
      if (!x.morte || !x.pessoas[a].vivo || !x.pessoas[b].vivo) continue;
      cumpridos++;
      expect(x.morte.decisoes).toMatchObject({ disponivel: [{ pessoaId: a, fracao: 1 }] });
      const h = herancaDoFim(x);
      const pa = h.partes.find(q => q.pessoaId === a)?.valor ?? 0, pb = h.partes.find(q => q.pessoaId === b)?.valor ?? 0;
      if (pa + pb > 1000) expect(pa).toBeGreaterThan(pb * 2);
    }
    expect(cumpridos).toBeGreaterThanOrEqual(3);
    // Sem testamento, a morte segue a lei (nenhuma decisão guardada).
    let semPapel = familia(5953, 88).v;
    for (let k = 0; k < 16 && !semPapel.morte; k++) semPapel = viver(semPapel, 1);
    if (semPapel.morte) expect(semPapel.morte.decisoes).toBeUndefined();
  }, 900000);
});

describe('VIDA 57 · a relação com o filho não cai só por falta de clique', () => {
  it('doze anos sem abrir a ficha: o filho próximo não vira "sem contato"', () => {
    for (const s of [5960, 5961, 5962]) {
      const { v, a, b } = familia(s, 52);
      let x = com(v, y => { for (const id of [a, b]) { y.vinculos[id].proximidade = 70; y.vinculos[id].tUltimoContato = y.t; } });
      for (let k = 0; k < 12 && !x.morte; k++) x = viver(x, 1);
      if (x.morte) continue;
      for (const id of [a, b]) {
        if (!x.pessoas[id].vivo) continue;
        const vin = x.vinculos[id];
        const mexeu = (x.familia57?.memoria?.[id]?.negados.length ?? 0) > 0 || vin.tensao >= 40;
        if (!mexeu) { expect(x.t - vin.tUltimoContato, `semente ${s}`).toBeLessThan(24); expect(vin.proximidade).toBeGreaterThanOrEqual(45); }
      }
    }
  }, 900000);
});
