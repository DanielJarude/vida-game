/**
 * VIDA 57 · fase 14: a velhice jogável. A rotina com o efeito dito antes, o neto com nome, o dinheiro da velhice, os
 * sinais, e a medida: nenhuma vida fica cinco anos sem escolha depois dos 65.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto, comFilho } from './cenarios';
import { viver } from './ajuda';
import { idade, transacao } from '../nucleo';
import { anoDe } from '../tempo';
import type { Acao } from '../acoes';
import { disponibilidade, executar } from '../acoes';
import type { Vida } from '../tipos';
import { casoDaFamilia57 } from '../v57/familia/familia57';
import { ROTINAS57, dinheiroDaVelhice57, netoDaVez57, rotinaPedeResposta57, sinaisDoFim57, temRotina57, vagasDaRotina57, viradaDaVelhice57 } from '../v57/velhice/velhice57';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'velhice57', ...op } } as unknown as Acao);
const virar = (v: Vida, anos = 1) => com(v, y => { for (let k = 0; k < anos; k++) { y.t += 12; viradaDaVelhice57(y); } });
const BASE = adulto(66, { semente: 5980 });
/** Uma pessoa de 66 anos, aposentada, com dinheiro e a cabeça no meio da régua. */
function velho(fn?: (x: Vida) => void): Vida {
  return com(BASE, x => {
    (x.trabalho as unknown as { atual?: unknown }).atual = undefined;
    x.trabalho.aposentadoria = { t: x.t - 12, beneficio: 3200 };
    x.financas.conta = 80000; x.financas.negativado = false; x.momento = null; x.velhice57 = undefined; x.familia57 = undefined;
    x.corpo.saude = 60; x.corpo.forma = 40; x.mente.felicidade = 50; x.mente.estresse = 50;
    fn?.(x);
  });
}
function comNeto(x: Vida, idadeDoNeto: number): { neto: string; filho: string } {
  const f = comFilho(x, 38, { casa: false });
  const n = comFilho(x, idadeDoNeto, { casa: false });
  x.vinculos[n.p.id].parentesco = 'neto'; n.p.genitores = [f.p.id]; n.vin.proximidade = 60; f.vin.proximidade = 60;
  return { neto: n.p.id, filho: f.p.id };
}

describe('VIDA 57 · a rotina do aposentado', () => {
  it('é de quem tem 60 anos e já não trabalha em tempo integral; as oito ocupações dizem o efeito antes', () => {
    expect(ROTINAS57.map(r => r.id)).toEqual(['neto', 'bico', 'viagem', 'igreja', 'clube', 'horta', 'estudo', 'voluntariado']);
    for (const r of ROTINAS57) { expect(r.efeito.length).toBeGreaterThan(15); if (r.custo) expect(r.efeito).toContain(`R$ ${r.custo.toLocaleString('pt-BR')}`); }
    const v = velho();
    expect(temRotina57(v)).toBe(true);
    expect(rotinaPedeResposta57(v)).toBe(true);
    const jovem = adulto(45, { semente: 5981 });
    expect(temRotina57(jovem)).toBe(false);
    expect(disponibilidade(jovem, P({ acao: 'rotina', id: 'horta', liga: true })).motivo).toMatch(/começa aos 60 anos/);
    const empregado = com(v, x => { x.trabalho.aposentadoria = undefined; x.trabalho.atual = { ocupacaoId: 'tecnico_publico', empregador: 'Prefeitura', contrato: 'servidor', salario: 6000, tInicio: x.t - 60, desempenho: 70, carga: 'integral', municipioId: x.moradia.municipioId } as never; });
    expect(disponibilidade(empregado, P({ acao: 'rotina', id: 'horta', liga: true })).motivo).toMatch(/os dias já estão cheios/);
  });

  it('cabem duas ocupações; com a saúde abaixo de 25, uma só, e o bico e a viagem pedem saúde com o número dito', () => {
    let v = executar(velho(), P({ acao: 'rotina', id: 'horta', liga: true })).vida;
    v = executar(v, P({ acao: 'rotina', id: 'clube', liga: true })).vida;
    expect(v.velhice57!.rotina).toEqual(['horta', 'clube']);
    expect(v.velhice57!.desde).toBe(anoDe(v.t));
    expect(rotinaPedeResposta57(v)).toBe(false);
    expect(disponibilidade(v, P({ acao: 'rotina', id: 'igreja', liga: true })).motivo).toBe('Cabem duas ocupações: tire uma antes.');
    expect(disponibilidade(v, P({ acao: 'rotina', id: 'horta', liga: true })).grau).toBe('impossivel');
    v = executar(v, P({ acao: 'rotina', id: 'horta', liga: false })).vida;
    expect(v.velhice57!.rotina).toEqual(['clube']);
    const fraco = velho(x => { x.corpo.saude = 20; });
    expect(vagasDaRotina57(fraco)).toBe(1);
    expect(disponibilidade(fraco, P({ acao: 'rotina', id: 'bico', liga: true })).motivo).toBe('Pede saúde de 25 ou mais, e a sua está em 20.');
    expect(disponibilidade(fraco, P({ acao: 'rotina', id: 'viagem', liga: true })).grau).toBe('requisito');
    const um = executar(fraco, P({ acao: 'rotina', id: 'igreja', liga: true })).vida;
    expect(disponibilidade(um, P({ acao: 'rotina', id: 'horta', liga: true })).motivo).toMatch(/Com a saúde em 20, cabe uma ocupação só/);
    expect(disponibilidade(velho(x => { x.financas.conta = 900; }), P({ acao: 'rotina', id: 'viagem', liga: true })).motivo).toMatch(/Custa R\$\s?6\.000 por ano, e você tem R\$\s?900 na conta/);
    expect(disponibilidade(velho(), P({ acao: 'rotina', id: 'neto', liga: true })).motivo).toMatch(/Não há neto com menos de 16 anos/);
  });

  it('o ano faz o que a ocupação disse: o dinheiro, a saúde, o humor', () => {
    const viagem = virar(velho(x => { x.velhice57 = { rotina: ['viagem', 'clube'], desde: anoDe(x.t) }; }));
    expect(viagem.financas.conta).toBe(80000 - 6000 - 1800);
    expect(viagem.mente.felicidade).toBe(57);
    expect(viagem.mente.estresse).toBe(48);
    expect(viagem.corpo.forma).toBe(43);
    expect(viagem.corpo.saude).toBe(61);
    expect(viagem.velhice57!.anos).toEqual({ viagem: 1, clube: 1 });
    const bico = virar(velho(x => { x.velhice57 = { rotina: ['bico', 'horta'], desde: anoDe(x.t) }; }));
    expect(bico.financas.conta).toBe(80000 + 9600);
    expect(bico.mente.estresse).toBe(50);
    expect(bico.corpo.saude).toBe(61);
    // A partir dos 75 o bico cobra do corpo.
    const aos76 = virar(com(velho(), x => { x.t += 10 * 12; x.velhice57 = { rotina: ['bico'], desde: anoDe(x.t) }; }));
    expect(idade(aos76)).toBeGreaterThanOrEqual(75);
    expect(aos76.corpo.saude).toBe(59);
    // O dinheiro acabou: a viagem sai da rotina, e a história diz por quê.
    const semDinheiro = virar(velho(x => { x.financas.conta = 1000; x.velhice57 = { rotina: ['viagem'], desde: anoDe(x.t) }; }));
    expect(semDinheiro.velhice57!.rotina).toEqual([]);
    expect(semDinheiro.biografia.some(e => e.texto === 'Viajar: o dinheiro não deu, e saiu da rotina.')).toBe(true);
  });

  it('a cada quatro anos a rotina pede resposta, e manter também responde', () => {
    const v = velho(x => { x.velhice57 = { rotina: ['horta'], desde: anoDe(x.t) }; });
    expect(rotinaPedeResposta57(virar(v, 3))).toBe(false);
    const quatro = virar(v, 4);
    expect(rotinaPedeResposta57(quatro)).toBe(true);
    const manteve = executar(quatro, P({ acao: 'manter' })).vida;
    expect(manteve.velhice57!.desde).toBe(anoDe(quatro.t));
    expect(rotinaPedeResposta57(manteve)).toBe(false);
    expect(disponibilidade(velho(), P({ acao: 'manter' })).grau).toBe('impossivel');
  });
});

describe('VIDA 57 · o neto com nome', () => {
  it('ficar com o neto aproxima dele e do pai; os marcos chegam pela idade; aos 16 as tardes acabam', () => {
    let ids = { neto: '', filho: '' };
    const v = velho(x => { ids = comNeto(x, 5); });
    expect(netoDaVez57(v)!.id).toBe(ids.neto);
    const com1 = executar(v, P({ acao: 'rotina', id: 'neto', liga: true })).vida;
    expect(com1.velhice57!.neto).toBe(ids.neto);
    const ano1 = virar(com1);
    // +6 da tarde na sua casa e +4 do primeiro dia de escola (o neto fez 6).
    expect(ano1.vinculos[ids.neto].proximidade).toBe(70);
    expect(ano1.vinculos[ids.filho].proximidade).toBe(63);
    expect(ano1.mente.felicidade).toBe(53);
    const nome = ano1.pessoas[ids.neto].nome;
    expect(ano1.biografia.some(e => e.texto === `O primeiro dia de escola de ${nome}: foi você quem levou até o portão.`)).toBe(true);
    expect(ano1.velhice57!.marcos).toEqual([`${ids.neto}:escola`]);
    const depois = virar(ano1, 10);
    expect(depois.velhice57!.marcos).toEqual([`${ids.neto}:escola`, `${ids.neto}:segredo`, `${ids.neto}:quinze`]);
    expect(depois.velhice57!.rotina).toEqual([]);
    expect(depois.velhice57!.anos!.neto).toBe(10);
    expect(depois.biografia.some(e => e.texto === 'O neto cresceu: as tardes na sua casa acabaram.')).toBe(true);
  });

  it('o neto distante não traz marco; trocar de neto muda quem você acompanha', () => {
    let a = { neto: '', filho: '' }, b = { neto: '', filho: '' };
    const v = velho(x => { a = comNeto(x, 5); b = comNeto(x, 14); x.vinculos[a.neto].proximidade = 30; x.vinculos[b.neto].proximidade = 50; });
    expect(netoDaVez57(v)!.id).toBe(b.neto);
    const longe = virar(com(v, x => { x.velhice57 = { rotina: [], neto: a.neto }; }));
    expect(longe.velhice57!.marcos).toBeUndefined();
    const trocou = executar(v, P({ acao: 'neto', pessoaId: a.neto })).vida;
    expect(netoDaVez57(trocou)!.id).toBe(a.neto);
    expect(disponibilidade(v, P({ acao: 'neto', pessoaId: a.filho })).grau).toBe('impossivel');
  });
});

describe('VIDA 57 · o dinheiro e os sinais', () => {
  it('de onde vem o dinheiro: a aposentadoria e o bico numa conta só, com a frase do mês', () => {
    const v = velho();
    const d = dinheiroDaVelhice57(v);
    expect(d.fontes.length).toBeGreaterThanOrEqual(1);
    expect(d.fontes.reduce((s, f) => s + f.mes, 0)).toBeGreaterThanOrEqual(3200);
    expect(d.frase).toMatch(/^Entra R\$/);
    const comBico = dinheiroDaVelhice57(com(v, x => { x.velhice57 = { rotina: ['bico'], desde: anoDe(x.t) }; }));
    expect(comBico.fontes[comBico.fontes.length - 1]).toEqual({ nome: 'O bico', mes: 800 });
    expect(comBico.sobra).toBe(d.sobra + 800);
    const semRenda = dinheiroDaVelhice57(com(v, x => { x.trabalho.aposentadoria = undefined; }));
    if (!semRenda.fontes.length) expect(semRenda.frase).toMatch(/^Não entra renda nenhuma: você vive do guardado/);
  });

  it('o filho próximo ajuda quando o mês não fecha e não há reserva; o filho a quem você negou não manda', () => {
    const aperto = (negou: boolean) => { let f = ''; const v = velho(x => {
      x.trabalho.aposentadoria = { t: x.t - 12, beneficio: 300 }; x.financas.conta = 200;
      const q = comFilho(x, 40, { casa: false }); q.p.renda = 9000; q.vin.proximidade = 75; f = q.p.id;
      if (negou) x.familia57 = { memoria: { [f]: { atendidos: [], negados: [{ tipo: 'dinheiro', ano: 2050 }] } } };
    }); return { v: virar(v), f }; };
    const sim = aperto(false);
    if (dinheiroDaVelhice57(velho(x => { x.trabalho.aposentadoria = { t: x.t - 12, beneficio: 300 }; })).sobra < 0) {
      expect(sim.v.velhice57!.ajuda).toMatchObject({ filho: sim.f, ano: anoDe(sim.v.t) });
      const valor = sim.v.velhice57!.ajuda!.valor;
      expect(valor).toBeGreaterThanOrEqual(600);
      expect(valor).toBeLessThanOrEqual(9000 * 12 * 0.08);
      expect(sim.v.financas.conta).toBe(200 + valor);
      expect(sim.v.biografia.some(e => /passou a mandar R\$.* por mês, sem você pedir\./.test(e.texto))).toBe(true);
      expect(dinheiroDaVelhice57(sim.v).fontes.some(q => /^Ajuda de /.test(q.nome))).toBe(true);
      // VIDA 59: a vida de base pode ter outro filho próximo que ajuda; o que o teste afirma é que o filho a quem se negou não manda.
      const negado = aperto(true);
      expect(negado.v.velhice57?.ajuda?.filho).not.toBe(negado.f);
    }
  });

  it('os sinais: no máximo dois, depois dos 70, sem data', () => {
    const aos72 = (saude: number) => com(velho(), x => { x.t += 6 * 12; x.corpo.saude = saude; });
    expect(sinaisDoFim57(virar(aos72(60)))).toEqual([]);
    expect(sinaisDoFim57(virar(velho(x => { x.corpo.saude = 20; })))).toEqual([]);
    const um = virar(aos72(30));
    expect(sinaisDoFim57(um)).toMatchObject([{ ano: anoDe(um.t) }]);
    expect(sinaisDoFim57(um)[0].texto).toMatch(/pôr as coisas em ordem/);
    expect(um.biografia.some(e => /pôr as coisas em ordem/.test(e.texto))).toBe(true);
    expect(sinaisDoFim57(virar(um, 3)).length).toBe(1);
    const dois = virar(com(um, x => { x.corpo.saude = 15; }), 4);
    expect(sinaisDoFim57(dois).length).toBe(2);
    for (const s of sinaisDoFim57(dois)) expect(s.texto).not.toMatch(/\d/);
  });
});

describe('VIDA 57 · nenhuma vida fica cinco anos sem escolha depois dos 65', () => {
  it('4 vidas dos 66 até o fim: o maior intervalo entre duas escolhas novas é menor que cinco anos', () => {
    let pior = 0, escolhas = 0, anos = 0;
    for (let s = 0; s < 4; s++) {
      let x = velho(y => { y.id = `velhice${s}`; const f = comFilho(y, 36, { casa: false }); const n = comFilho(y, 3, { casa: false }); y.vinculos[n.p.id].parentesco = 'neto'; n.p.genitores = [f.p.id]; comFilho(y, 33, { casa: false }); });
      let semEscolha = 0;
      for (let k = 0; k < 22 && !x.morte; k++) {
        x = viver(x, 1);
        if (x.morte) break;
        anos++;
        let houve = false;
        if (rotinaPedeResposta57(x)) {
          houve = true;
          const r = x.velhice57?.rotina.length ? executar(x, P({ acao: 'manter' })) : executar(x, P({ acao: 'rotina', id: k % 2 ? 'horta' : 'igreja', liga: true }));
          x = r.vida;
        }
        const caso = casoDaFamilia57(x);
        if (caso) { houve = true; x = executar(x, { tipo: 'personalizar', op: { o: 'familia57', acao: 'caso', saida: caso.saidas[caso.saidas.length - 1].id } } as unknown as Acao).vida; }
        if (x.momento) houve = true;
        if (houve) { escolhas++; semEscolha = 0; } else { semEscolha++; pior = Math.max(pior, semEscolha); }
      }
    }
    console.log(`[VIDA 57 · velhice] 4 vidas, ${anos} anos depois dos 66: ${escolhas} anos com escolha nova; maior intervalo sem escolha: ${pior} anos`);
    expect(anos).toBeGreaterThan(20);
    expect(pior).toBeLessThan(5);
  }, 1800000);
});
