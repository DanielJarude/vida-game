/**
 * VIDA 57 · fase 16: religião e fé. A comunidade com gente de nome e o lugar que se ocupa nela, a promessa lembrada, a
 * ajuda que chega a quem frequenta, a cobrança, a saída, e as palavras de cada tradição.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { anoDe } from '../tempo';
import type { Acao } from '../acoes';
import { disponibilidade, executar } from '../acoes';
import type { Vida } from '../tipos';
import { CRENCAS14, ORDEM_CRENCAS14, type Crenca14 } from '../dados14/crencas/crencas';
import { garantirCrenca14, religiosa } from '../v14/crencas/crencas';
import { PALAVRAS57, apertoDeAgora57, cobrancaAberta57, comunidade57, custoDaPaga57, frequenta57, lugarNaComunidade57, palavrasDe57, promessaAberta57, promessasVencidas57, terreiroPerseguido57, viradaDaFe57 } from '../v57/fe/fe57';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'fe57', ...op } } as unknown as Acao);
const virar = (v: Vida, anos = 1) => com(v, y => { for (let k = 0; k < anos; k++) { y.t += 12; viradaDaFe57(y); } });
const BASE = adulto(35, { semente: 6021 });
/** Uma pessoa de 35 anos, empregada, sem aperto nenhum, com a fé e a prática pedidas. */
function fiel(crenca: Crenca14 = 'catolica', regular = true, fn?: (x: Vida) => void): Vida {
  return com(BASE, x => {
    x.fe57 = undefined; x.momento = null; x.velhice57 = undefined;
    const e = garantirCrenca14(x); e.atual = crenca; e.pratica = regular ? 'regular' : 'ocasional';
    x.rotinas = x.rotinas.filter(r => r.id !== 'igreja');
    if (regular) x.rotinas.push({ id: 'igreja', tInicio: x.t, nivel: 1 });
    x.trabalho.atual = { ocupacaoId: 'tecnico_publico', empregador: 'Prefeitura', contrato: 'servidor', salario: 5000, tInicio: x.t - 60, desempenho: 70, carga: 'integral', municipioId: x.moradia.municipioId } as never;
    x.financas.conta = 30000; x.financas.negativado = false; x.corpo.saude = 80; x.mente.estresse = 50; x.mente.felicidade = 50;
    if (x.justica) { x.justica.prisao = undefined; x.justica.tSaida = undefined; }
    for (const p of Object.values(x.pessoas)) if (!p.vivo) p.tMorte = x.t - 240;
    fn?.(x);
  });
}
const semTrabalho = (x: Vida) => { (x.trabalho as unknown as { atual?: unknown }).atual = undefined; x.trabalho.aposentadoria = undefined; x.caminhos.negocio = undefined; };

describe('VIDA 57 · as palavras de cada tradição', () => {
  it('toda tradição com prática tem as suas palavras, e nenhuma usa as de outra', () => {
    for (const c of ORDEM_CRENCAS14) if (religiosa(c) && CRENCAS14[c].pratica) expect(PALAVRAS57[c], c).toBeTruthy();
    for (const c of ['candomble', 'umbanda', 'islamismo', 'judaismo', 'budismo', 'hinduismo', 'sikhismo', 'xintoismo', 'indigena', 'espirita'] as Crenca14[]) {
      const w = palavrasDe57(c);
      expect(`${w.lider} ${w.irmaos} ${w.contribuicao} ${w.servico}`, c).not.toMatch(/pastor|padre|paróquia|dízimo|missa|igreja/);
    }
    expect(palavrasDe57('islamismo')).toMatchObject({ lider: 'o imã', contribuicao: 'o zakat' });
    expect(palavrasDe57('judaismo')).toMatchObject({ lider: 'o rabino', contribuicao: 'a tzedaká' });
    expect(palavrasDe57('candomble').irmaos).toBe('os filhos da casa');
    expect(palavrasDe57('catolica').promessa).toBe('a promessa');
    expect(palavrasDe57('evangelica').promessa).toBe('o voto');
  });

  it('a perseguição aos terreiros é do Brasil de antes de 1976, e só dos terreiros', () => {
    const v = fiel('candomble');
    expect(terreiroPerseguido57(v, 'candomble', 1950)).toBe(true);
    expect(terreiroPerseguido57(v, 'umbanda', 1975)).toBe(true);
    expect(terreiroPerseguido57(v, 'candomble', 1976)).toBe(false);
    expect(terreiroPerseguido57(v, 'catolica', 1950)).toBe(false);
  });
});

describe('VIDA 57 · frequentar', () => {
  it('a comunidade tem três pessoas com nome, e o lugar anda com os anos e com o serviço', () => {
    const v = fiel();
    expect(frequenta57(v)).toBe(true);
    const um = virar(v);
    const c = comunidade57(um)!;
    expect(c).toMatchObject({ crenca: 'catolica', lugarDeEncontro: 'a paróquia', lugar: 'chegando', anos: 1, frequenta: true });
    expect(c.gente.length).toBe(3);
    expect(c.gente[0].papel).toBe('o padre');
    expect(c.gente[1].nome).toMatch(/^(dona|seu) \S+$/);
    for (const g of c.gente) expect(g.nome.length).toBeGreaterThan(2);
    const tres = virar(um, 2);
    expect(lugarNaComunidade57(tres)).toBe('da_casa');
    expect(tres.biografia.some(e => e.texto === 'Depois de três anos, você já é da casa na paróquia: guardam o seu lugar.')).toBe(true);
    expect(comunidade57(tres)!.gente.map(g => g.nome)).toEqual(c.gente.map(g => g.nome));
    // O serviço pede um ano de casa.
    expect(disponibilidade(v, P({ acao: 'servir', liga: true })).motivo).toBe('Pede um ano de frequência; você tem 0.');
    const serve = executar(tres, P({ acao: 'servir', liga: true })).vida;
    expect(lugarNaComunidade57(serve)).toBe('serve');
    expect(serve.biografia.some(e => e.texto === 'Passou a ajudar na pastoral.')).toBe(true);
    const muito = virar(serve, 12);
    expect(muito.fe57).toMatchObject({ anos: 15, anosDeServico: 12 });
    expect(lugarNaComunidade57(muito)).toBe('referencia');
  });

  it('quem não frequenta toda semana não entra na comunidade; quem não tem fé não tem painel', () => {
    const ocasional = virar(fiel('catolica', false), 3);
    expect(frequenta57(ocasional)).toBe(false);
    expect(ocasional.fe57?.gente).toBeUndefined();
    expect(comunidade57(ocasional)).toMatchObject({ gente: [], anos: 0, frequenta: false });
    expect(comunidade57(fiel('ateismo', false))).toBeUndefined();
    expect(disponibilidade(fiel('ateismo', false), P({ acao: 'prometer', paga: 'doacao' })).motivo).toBe('Isto é de quem tem uma fé.');
  });
});

describe('VIDA 57 · a promessa', () => {
  it('só se promete no aperto; prometer alivia na hora e pagar custa o que foi dito', () => {
    const bem = fiel();
    expect(apertoDeAgora57(bem)).toBeUndefined();
    expect(disponibilidade(bem, P({ acao: 'prometer', paga: 'jornada' })).motivo).toMatch(/^Promessa se faz no aperto/);
    const doente = fiel('catolica', true, x => { x.corpo.saude = 30; });
    expect(apertoDeAgora57(doente)).toBe('doenca');
    const prometeu = executar(doente, P({ acao: 'prometer', paga: 'jornada' })).vida;
    expect(prometeu.mente.estresse).toBe(44);
    expect(promessaAberta57(prometeu)).toMatchObject({ motivo: 'doenca', paga: 'jornada', crenca: 'catolica', prazo: doente.t + 36 });
    expect(prometeu.biografia.some(e => e.texto === 'Na doença, fez uma promessa: a peregrinação a um santuário, a pé no último trecho.')).toBe(true);
    expect(disponibilidade(prometeu, P({ acao: 'prometer', paga: 'doacao' })).motivo).toBe('Há uma promessa em aberto: pague essa primeiro.');
    expect(custoDaPaga57(prometeu, 'jornada')).toBe(3000);
    const pagou = executar(prometeu, P({ acao: 'pagar' })).vida;
    expect(pagou.financas.conta).toBe(prometeu.financas.conta - 3000);
    expect(pagou.mente.felicidade).toBe(prometeu.mente.felicidade + 5);
    expect(pagou.fe57!.promessas![0].cumprida).toBe(anoDe(prometeu.t));
    expect(promessaAberta57(pagou)).toBeUndefined();
    expect(disponibilidade(com(prometeu, x => { x.financas.conta = 100; }), P({ acao: 'pagar' })).motivo).toMatch(/Custa R\$\s?3\.000, e você tem R\$\s?100 na conta/);
    // O voto do evangélico tem a palavra dele.
    const voto = executar(fiel('evangelica', true, x => { x.corpo.saude = 30; }), P({ acao: 'prometer', paga: 'servico' })).vida;
    expect(voto.biografia.some(e => e.texto === 'Na doença, fez um voto: um ano inteiro no ministério.')).toBe(true);
  });

  it('a promessa é lembrada: vencida sem pagar, fica na história, pesa três anos, e ainda pode ser paga com o atraso dito', () => {
    const prometeu = executar(fiel('catolica', true, x => { x.corpo.saude = 30; }), P({ acao: 'prometer', paga: 'doacao' })).vida;
    const sarou = com(prometeu, x => { x.corpo.saude = 80; x.mente.felicidade = 50; });
    const tres = virar(sarou, 3);
    expect(promessasVencidas57(tres)).toEqual([]);
    expect(tres.mente.felicidade).toBe(50);
    const venceu = virar(tres);
    const ano = anoDe(venceu.t);
    expect(promessasVencidas57(venceu)).toMatchObject([{ vencida: ano, paga: 'doacao' }]);
    expect(venceu.biografia.some(e => new RegExp(`^A promessa de ${anoDe(prometeu.t)} venceu sem ser paga: uma doação de R\\$`).test(e.texto))).toBe(true);
    expect(venceu.mente.felicidade).toBe(48);
    const dezAnos = virar(venceu, 10);
    // Pesou três anos (−2 por ano) e parou; a promessa continua lá.
    expect(dezAnos.mente.felicidade).toBe(44);
    expect(promessasVencidas57(dezAnos).length).toBe(1);
    expect(dezAnos.biografia.filter(e => /venceu sem ser paga/.test(e.texto)).length).toBe(1);
    const pagou = executar(dezAnos, P({ acao: 'pagar' })).vida;
    expect(pagou.fe57!.promessas![0]).toMatchObject({ vencida: ano, cumprida: anoDe(dezAnos.t) });
    expect(pagou.mente.felicidade).toBe(47);
    expect(pagou.biografia.some(e => new RegExp(`^Pagou, com 1[01] anos de atraso, a promessa de ${anoDe(prometeu.t)}`).test(e.texto))).toBe(true);
  });
});

describe('VIDA 57 · a comunidade ajuda e cobra', () => {
  it('a ajuda chega a quem frequenta: no desemprego, quem é da casa recebe a coleta; quem não frequenta, nada', () => {
    const daCasa = com(virar(fiel(), 3), x => { semTrabalho(x); x.financas.conta = 500; x.mente.estresse = 50; x.mente.felicidade = 50; });
    expect(apertoDeAgora57(daCasa)).toBe('desemprego');
    const ajudado = virar(daCasa);
    expect(ajudado.fe57!.ajudas).toEqual([{ ano: anoDe(ajudado.t), motivo: 'desemprego', valor: 1800 }]);
    expect(ajudado.financas.conta).toBe(500 + 1800);
    expect(ajudado.mente.estresse).toBe(42);
    expect(ajudado.mente.felicidade).toBe(54);
    expect(ajudado.biografia.some(e => /^No desemprego, a gente da paróquia apareceu: fizeram uma coleta de R\$\s?1\.800, e \S+ espalhou que você procura trabalho\.$/.test(e.texto))).toBe(true);
    // Não de novo antes de três anos.
    expect(virar(ajudado, 2).fe57!.ajudas!.length).toBe(1);
    expect(virar(ajudado, 3).fe57!.ajudas!.length).toBe(2);
    // Quem está chegando recebe menos; quem não frequenta, nada.
    const chegando = virar(fiel('catolica', true, x => { semTrabalho(x); x.financas.conta = 500; }));
    expect(chegando.fe57!.ajudas).toMatchObject([{ valor: 600 }]);
    const deFora = virar(fiel('catolica', false, x => { semTrabalho(x); x.financas.conta = 500; }), 4);
    expect(deFora.fe57?.ajudas).toBeUndefined();
    expect(deFora.financas.conta).toBe(500);
    // Na doença a ajuda é presença, sem dinheiro.
    const doente = virar(com(virar(fiel(), 3), x => { x.corpo.saude = 30; }));
    expect(doente.fe57!.ajudas).toMatchObject([{ motivo: 'doenca', valor: 0 }]);
    expect(doente.biografia.some(e => /^Na doença, a gente da paróquia apareceu: \S+ organizou o rodízio de visitas/.test(e.texto))).toBe(true);
  });

  it('a comunidade cobra a contribuição a cada quatro anos; cada resposta faz o que disse', () => {
    const cobrado = virar(fiel(), 4);
    const m = cobrancaAberta57(cobrado)!;
    expect(m.tipo).toBe('contribuicao');
    expect(m.titulo).toBe('Falaram do dízimo da paróquia');
    expect(m.saidas.map(s => s.id)).toEqual(['contribuir', 'umavez', 'recusar']);
    for (const s of m.saidas) expect(s.efeito.length).toBeGreaterThan(15);
    const recusou = executar(cobrado, P({ acao: 'cobranca', saida: 'recusar' })).vida;
    expect(recusou.fe57!.anos).toBe(cobrado.fe57!.anos! - 2);
    expect(recusou.financas.conta).toBe(cobrado.financas.conta);
    const umaVez = executar(cobrado, P({ acao: 'cobranca', saida: 'umavez' })).vida;
    expect(umaVez.financas.conta).toBe(cobrado.financas.conta - m.saidas[1].custo!);
    const contribui = executar(cobrado, P({ acao: 'cobranca', saida: 'contribuir' })).vida;
    expect(contribui.fe57!.contribui).toBe(0.03);
    const anoDepois = virar(contribui);
    expect(anoDepois.financas.conta).toBeLessThan(contribui.financas.conta);
    expect(contribui.financas.conta - anoDepois.financas.conta).toBeLessThanOrEqual(5000 * 12 * 0.03 * 1.5);
    // Quem já contribui não é cobrado de novo por isso.
    expect(cobrancaAberta57(virar(contribui, 5))?.tipo).not.toBe('contribuicao');
    expect(disponibilidade(fiel(), P({ acao: 'cobranca', saida: 'recusar' })).grau).toBe('impossivel');
  });

  it('quem tinha lugar e deixa de aparecer é procurado; não responder custa anos de casa', () => {
    const sumiu = com(virar(fiel(), 5), x => { x.rotinas = x.rotinas.filter(r => r.id !== 'igreja'); garantirCrenca14(x).pratica = 'ocasional'; x.fe57!.caso = undefined; x.fe57!.proximaCobranca = 0; });
    const procurado = virar(sumiu);
    expect(cobrancaAberta57(procurado)).toMatchObject({ tipo: 'presenca', titulo: 'Sentiram a sua falta' });
    expect(executar(procurado, P({ acao: 'cobranca', saida: 'calar' })).vida.fe57!.anos).toBe(2);
    const voltou = executar(procurado, P({ acao: 'cobranca', saida: 'voltar' })).vida;
    expect(frequenta57(voltou)).toBe(true);
    expect(voltou.fe57!.anos).toBe(5);
  });
});

describe('VIDA 57 · sair ou mudar de fé', () => {
  it('custa o lugar no grupo e a gente dele, e a história diz quantos anos de casa ficaram para trás', () => {
    const cinco = virar(fiel(), 5);
    const nomes = cinco.fe57!.gente!.filter(g => g.papel !== 'lider').map(g => g.nome);
    const saiu = virar(com(cinco, x => { garantirCrenca14(x).atual = 'budismo'; x.mente.felicidade = 50; }));
    expect(saiu.fe57!.saidas).toEqual([{ ano: anoDe(saiu.t), crenca: 'catolica', anos: 5 }]);
    expect(saiu.biografia.some(e => e.texto === `Deixar a paróquia custou: ${nomes.join(' e ')} deixou de procurar você, depois de 5 anos de casa.`)).toBe(true);
    // A comunidade nova começa do zero, com outra gente e as palavras dela.
    const c = comunidade57(saiu)!;
    expect(c).toMatchObject({ crenca: 'budismo', lugar: 'chegando', anos: 1, lugarDeEncontro: 'o templo' });
    expect(c.gente[0].papel).toBe('o monge');
    // Quem mal chegou sai sem custo.
    const cedo = virar(com(virar(fiel(), 1), x => { garantirCrenca14(x).atual = 'ateismo'; x.rotinas = x.rotinas.filter(r => r.id !== 'igreja'); x.mente.felicidade = 50; }));
    expect(cedo.mente.felicidade).toBe(50);
    expect(cedo.biografia.some(e => /custou/.test(e.texto) && /anos de casa/.test(e.texto))).toBe(false);
  });
});
