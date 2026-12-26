/** VIDA 71 · as duas casas: a semana de cada filho, o ex, o juiz, o dinheiro, as datas, os enteados. */
import { describe, expect, it } from 'vitest';
import { avancarAno } from '../ano';
import { disponibilidade, executar, type Acao } from '../acoes';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar71';
import { filhos, idadePessoa, seusFilhos71 } from '../nucleo';
import { interpretar } from '../save';
import { calcularHeranca } from '../sistemas/partilha';
import { orcamento } from '../sistemas/dinheiro';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { rngDe } from '../rng';
import { esperas58 } from '../sistemas/ganchos58';
import { noitesComVoce71, outrosLados71, pensoes71 } from '../sistemas/pensao71';
import { portaCasas71 } from '../sistemas/portas71';
import { terminar } from '../sistemas/romance';
import { sucessores } from '../sistemas/sucessao';
import type { Pessoa, Vida } from '../tipos';
import { anoDasCasas71, arco71, assuntosParaConversar71, avaliar71, casasDe71, casosNaTela71, contaDoArco71, contexto71, conversa71, dispCasas71, fazerCasas71, festas71, menores71, noitesDeTrabalho71, semJuiz71, sente71, tom71 } from '../v71/casas71';
import { melhorSemana71, noitesCa71, seguidas71, trocas71 } from '../v71/casasSemana71';
import { SITUACOES71, SITUACOES_DO_ENTEADO71 } from '../v71/dados/casasCasos71';
import { leiDaGuarda71 } from '../v71/dados/casasLeis71';
import type { OpCasas71 } from '../v71/casasTipos71';
import { crencaDe } from '../v14/crencas/crencas';
import { adulto, comFilho, comParceiro, comParente, sozinho } from './cenarios';
import { separados, type O } from './casas71Vidas';
import { responderTudo } from './ajuda';
import { situacaoAfetiva } from '../../ui/leitura';

const reabrirVida = (v: Vida): Vida => { const r = interpretar(JSON.stringify(v)); if (r.tipo !== 'ok') throw new Error('save'); return r.vida; };
const A = (op: OpCasas71): Acao => ({ tipo: 'personalizar', op } as Acao);
const semanaDe = (fs: Pessoa[], ...s: string[]) => Object.fromEntries(fs.map((f, k) => [f.id, s[k] ?? s[0]]));
const pensaoPaga = (v: Vida) => orcamento(v).saidas.filter(l => /Pensão dos filhos que moram com o outro lado/.test(l.rotulo)).reduce((s, l) => s - l.valor, 0);
const pensaoRecebida = (v: Vida) => orcamento(v).entradas.filter(l => /^Pensão que .* paga pelos filhos/.test(l.rotulo)).reduce((s, l) => s + l.valor, 0);
const com = (v: Vida, f: (x: Vida) => void) => { const x = structuredClone(v); f(x); return x; };

describe('VIDA 71 · a semana', () => {
  it('conta trocas e noites seguidas em volta da semana, e acha a semana que cabe', () => {
    expect(trocas71('ccccllc')).toBe(2); expect(trocas71('clclclc')).toBe(6); expect(seguidas71('lcccccl', 'l')).toBe(2);
    const s = melhorSemana71(3, { plantaoEx: [1, 3] });
    expect(noitesCa71(s)).toBe(4); expect(s[1]).toBe('c'); expect(s[3]).toBe('c'); expect(trocas71(s)).toBeLessThanOrEqual(4);
  });
  it('a porta abre com filho menor do outro lado, e só com ele', () => {
    const { v } = separados();
    expect(portaCasas71(v)).toBe(true); expect(outrosLados71(v)).toHaveLength(1);
    expect(portaCasas71(separados({ filhos: [[19, 'masculino', true]] }).v)).toBe(false);
    const s = adulto(30); sozinho(s); expect(portaCasas71(s)).toBe(false);
  });
  it('propor, ouvir e fechar muda a casa de verdade; insistir custa o clima', () => {
    const { v, ex, fs } = separados();
    const p = executar(v, A({ o: 'casas71', acao: 'propor', ex: ex.id, semana: semanaDe(fs, 'cccclll') })).vida;
    const r = arco71(p, ex.id)!.resp!;
    expect(r.tipo).toBe('sim');
    const f = executar(p, A({ o: 'casas71', acao: 'responder', ex: ex.id, como: 'fechar' })).vida;
    expect(arco71(f, ex.id)!.origem).toBe('acordo'); expect(noitesComVoce71(f, fs[0].id)).toBe(4); expect(tom71(f, ex.id)).toBeGreaterThan(tom71(v, ex.id));
    const q = executar(v, A({ o: 'casas71', acao: 'propor', ex: ex.id, semana: semanaDe(fs, 'ccccccc') })).vida;
    expect(arco71(q, ex.id)!.resp!.tipo).not.toBe('sim');
    const i = executar(q, A({ o: 'casas71', acao: 'responder', ex: ex.id, como: 'insistir' })).vida;
    expect(arco71(i, ex.id)!.origem).toBe('imposta'); expect(tom71(i, ex.id)).toBeLessThan(tom71(v, ex.id));
  });
  it('quem tem menos de quatro noites cá perde o convívio "casa", e o orçamento conta só as noites daqui', () => {
    const { v, ex, fs } = separados();
    const x = com(v, y => { const a = { ...arco71(y, ex.id)!, semana: semanaDe(fs, 'ccccccl') }; casasDe71(y).arcos.push(a); a.resp = { tipo: 'sim', pede: { semana: semanaDe(fs, 'llllccc') }, fala: '' }; fazerCasas71(y, { o: 'casas71', acao: 'responder', ex: ex.id, como: 'fechar' }); });
    for (const f of fs) { expect(x.vinculos[f.id].convivio).not.toContain('casa'); expect(noitesComVoce71(x, f.id)).toBe(3); }
    const criacao = (y: Vida) => orcamento(y).saidas.find(l => /^Criação dos filhos/.test(l.rotulo))?.valor ?? 0;
    expect(-criacao(x)).toBeGreaterThan(0); expect(-criacao(x)).toBeLessThan(-criacao(v) * 0.6);
  });
});

describe('VIDA 71 · a pensão numa conta só', () => {
  it('sem combinado aberto vale a conta de sempre; nunca se paga e se recebe pelo mesmo filho', () => {
    const { v, fs } = separados();
    expect(pensaoRecebida(v)).toBeGreaterThan(0); expect(pensaoPaga(v)).toBe(0);
    const la = separados({ filhos: [[10, 'masculino', false]] }).v;
    expect(pensaoRecebida(la)).toBe(0);
    expect(Math.abs(pensaoPaga(la) - pensoes71(la, orcamento(la).entradas.filter(l => l.de !== 'familia' && l.de !== 'parceria').reduce((s, l) => s + l.valor, 0)).paga)).toBeLessThanOrEqual(1);
    const p = pensoes71(v, 5000); expect(p.recebe.flatMap(r => r.filhos).filter(id => p.porFilho.some(x => x.id === id))).toEqual([]); expect(p.recebe[0].filhos).toHaveLength(fs.length);
  });
  it('a semana no meio baixa o valor; dividir por assunto, mais ainda; a tela diz o mesmo número do orçamento', () => {
    const { v, ex, fs } = separados();
    const cheio = contaDoArco71(v, arco71(v, ex.id)!).entra;
    expect(cheio).toBe(pensaoRecebida(v));
    const meio = com(v, y => { casasDe71(y).arcos.push({ ...arco71(y, ex.id)!, semana: semanaDe(fs, 'cccclll') }); });
    expect(pensaoRecebida(meio)).toBeLessThan(cheio); expect(contaDoArco71(meio, arco71(meio, ex.id)!).entra).toBe(pensaoRecebida(meio));
    const div = executar(meio, A({ o: 'casas71', acao: 'dinheiro', ex: ex.id, valor: 'dividido' })).vida;
    expect(pensaoRecebida(div)).toBeLessThan(pensaoRecebida(meio)); expect(contaDoArco71(meio, arco71(meio, ex.id)!, 'dividido').entra).toBe(pensaoRecebida(div));
    // O ex que morreu não paga nem recebe.
    const morto = com(meio, y => { y.pessoas[ex.id].vivo = false; });
    expect(pensaoRecebida(morto)).toBe(0); expect(pensaoPaga(morto)).toBe(0);
  });
  it('a decisão antiga de guarda num save velho some, sem abrir nada e sem mudar a conta', () => {
    const { v, ex } = separados();
    v.casal57 = { par: '', guarda: { ex: ex.id, t: v.t - 5 } };
    const velho = reabrirVida(v);
    expect(esperas58(velho).some(e => /guarda/.test(e.id))).toBe(false); expect(pensaoRecebida(velho)).toBe(pensaoRecebida(v));
    const depois = responderTudo(avancarAno(velho).vida);
    expect(depois.casal57?.guarda).toBeUndefined();
  });
});

describe('VIDA 71 · o juiz', () => {
  it('pode impor a semana contra a vontade, custa o advogado, e trava a mudança por conta própria', () => {
    const { v, ex, fs } = separados({ municipioId: 'recife-pe' });
    let contra = 0; const n = 120;
    for (let s = 0; s < n; s++) {
      const y = com(v, x => { x.id = `juiz${s}`; fazerCasas71(x, { o: 'casas71', acao: 'propor', ex: ex.id, semana: semanaDe(fs, 'ccccccc') }); });
      const antes = y.financas.conta;
      const d = executar(y, A({ o: 'casas71', acao: 'responder', ex: ex.id, como: 'juiz' })).vida, a = arco71(d, ex.id)!;
      expect(d.financas.conta).toBeLessThan(antes); expect(a.origem).toBe('juiz'); expect(a.resp).toBeUndefined();
      for (const f of fs) expect(d.vinculos[f.id].convivio.includes('casa')).toBe(noitesCa71(a.semana[f.id]) >= 4);
      if (fs.some(f => a.semana[f.id] !== 'ccccccc')) contra++;
    }
    expect(contra).toBe(n); // com a lei de hoje no Brasil, ninguém leva a semana inteira
  });
  it('o processo do outro lado tem prazo: sem resposta, a audiência acontece na virada', () => {
    const { v, ex, fs } = separados();
    const x = com(v, y => { const a = { ...arco71(y, ex.id)!, processo: { t: y.t, pede: { semana: semanaDe(fs, 'lllllll') } } }; casasDe71(y).arcos.push(a); });
    expect(esperas58(x).some(e => e.id.startsWith('casas71:'))).toBe(true);
    expect(dispCasas71(x, { o: 'casas71', acao: 'propor', ex: ex.id, semana: semanaDe(fs, 'cccclll') }).grau).not.toBe('permitido');
    const d = responderTudo(avancarAno(x).vida);
    if (arco71(d, ex.id)) expect(arco71(d, ex.id)!.processo).toBeUndefined();
    expect(d.biografia.some(e => /audiência que Rafael pediu aconteceu sem uma resposta sua/.test(e.texto))).toBe(true);
  });
  it('duas mulheres antes do reconhecimento: não há juiz, e a tela diz por quê', () => {
    const { v, ex } = separados({ ex: 'feminino' });
    expect(semJuiz71(v, arco71(v, ex.id)!)).toBeUndefined();
    const antes = com(v, x => { x.t = 2003 * 12; });
    expect(semJuiz71(antes, { ...arco71(v, ex.id)! })).toMatch(/ainda não reconhece/);
  });
  it('a lei muda com o ano e o país, e só cita o que foi conferido', () => {
    expect(leiDaGuarda71('BR', 1965)).toMatchObject({ tipo: 'um', culpa: true }); expect(leiDaGuarda71('BR', 1990).tipo).toBe('um'); expect(leiDaGuarda71('BR', 2010).tipo).toBe('pode'); expect(leiDaGuarda71('BR', 2024).tipo).toBe('dois');
    expect(leiDaGuarda71('SE', 2020).texto).toBeUndefined(); expect(leiDaGuarda71('JP', 2020).tipo).toBe('um');
  });
});

describe('VIDA 71 · cada vida, a sua situação', () => {
  /** Tudo o que pode aparecer nesta vida, sem sorteio. */
  const cabem = (v: Vida, ex: Pessoa) => { const a = arco71(v, ex.id)!; return new Set(menores71(v, a).flatMap(f => { const c = contexto71(v, a, f); return SITUACOES71.filter(s => s.quando(c)).map(s => { const t = `${s.titulo(c)} ${s.texto(c)} ${s.opcoes.filter(o => !o.quando || o.quando(c)).map(o => `${typeof o.rotulo === 'string' ? o.rotulo : o.rotulo(c)} ${o.depois(c)}`).join(' ')}`; expect(t).not.toMatch(/undefined|NaN|\[object|null/); return s.id; }); })); };
  const arco = (v: Vida, ex: Pessoa, m: object) => { casasDe71(v).arcos = [{ ...arco71(v, ex.id)!, ...m }]; };
  const vidas: [string, () => { v: Vida; ex: Pessoa }, string[], string[]][] = [
    ['irmãos separados, muitas trocas', () => { const s = separados(); arco(s.v, s.ex, { semana: { [s.fs[0].id]: 'cclcclc', [s.fs[1].id]: 'lcclccl' } }); return s; }, ['irmaos', 'caderno', 'esqueceu'], ['chegada', 'longe_voz', 'bebe_mama', 'teen_quarto']],
    ['adolescente que não quer trocar de quarto', () => { const s = separados({ idade: 44, filhos: [[15, 'feminino', true]] }); return s; }, ['teen_quarto'], ['irmaos', 'esqueceu', 'voltam', 'bebe_mama', 'desenho']],
    ['bebê que mama', () => { const s = separados({ idade: 30, filhos: [[0, 'feminino', true]] }); arco(s.v, s.ex, { semana: { [s.fs[0].id]: 'ccccllc' } }); return s; }, ['bebe_mama'], ['recado', 'caderno', 'visita_curta', 'gasto_extra']],
    ['pai com bebê que mama na mãe', () => separados({ idade: 30, eu: 'masculino', ex: 'feminino', filhos: [[0, 'masculino', false]] }), ['bebe_la'], ['bebe_mama', 'plantao_la']],
    ['ex bombeiro, sem ajuda', () => { const s = separados({ ocup: 'bombeiro' }); arco(s.v, s.ex, { semana: semanaDe(s.fs, 'cllllcc') }); return s; }, ['plantao_la'], ['plantao_ca', 'longe_voz']],
    ['filho com diabetes', () => { const s = separados(); s.fs[0].condicoes = [{ id: 'diabetes', tInicio: s.v.t - 20, gravidade: 2, diagnosticada: true, tratando: true }]; return s; }, ['remedio'], ['chegada']],
    ['outra cidade do estado', () => separados({ cidadeEx: 'caruaru-pe' }), ['chegada'], ['caderno', 'visita_curta', 'plantao_la', 'febre_la', 'bicho']],
    ['outro país', () => separados({ cidadeEx: 'pt:lisboa' }), ['longe_voz', 'fala_diferente'], ['chegada', 'remedio', 'regras', 'recado', 'visita_curta']],
    ['traição sua, filho de dez', () => separados({ quem: 'ela', traicao: true, anos: 1 }), ['culpa'], ['traido']],
    ['avó por perto', () => { const s = separados(); const { p } = comParente(s.v, 'mae', 63, 'feminino'); p.saude = 80; contratar(s.v, rngDe(s.v.id, 'avo'), ocupacao('analista_adm'), 'oportunidade'); return s; }, ['avo_ajuda'], ['longe_voz']],
    ['dois ex', () => { const s = separados(); const { p: b, vin } = comParceiro(s.v, { anos: 4 }); vin.romance = { ...vin.romance!, estagio: 'ex', fim: 'termino', tEstagio: s.v.t - 24 }; vin.convivio = []; const f = comFilho(s.v, 3, { outroId: b.id, casa: true }).p; f.nome = 'Bento'; return s; }, ['dois_ex'], ['longe_voz']]
  ];
  it('onze vidas, onze conjuntos diferentes; o impossível não aparece', () => {
    const vistos: string[] = [];
    for (const [nome, faz, tem, nao] of vidas) {
      const { v, ex } = faz(), s = cabem(v, ex);
      for (const id of tem) expect(s.has(id), `${nome}: devia ter ${id} (${[...s]})`).toBe(true);
      for (const id of nao) expect(s.has(id), `${nome}: não devia ter ${id}`).toBe(false);
      vistos.push([...s].sort().join(','));
    }
    expect(new Set(vistos).size).toBe(vidas.length);
  });
  it('a resposta do ex muda com a vida: plantão, bebê, mágoa, casa pequena', () => {
    const fala = (o: O, s: string, m?: (v: Vida, ex: Pessoa) => void) => { const x = separados(o); m?.(x.v, x.ex); return avaliar71(x.v, arco71(x.v, x.ex.id)!, { semana: semanaDe(x.fs, s) }); };
    const noites = noitesDeTrabalho71('bombeiro', separados().ex.id), s = [0, 1, 2, 3, 4, 5, 6].map(d => (noites.includes(d) || d === 5 ? 'l' : 'c')).join('');
    const rs = [fala({}, 'cccclll'), fala({ ocup: 'bombeiro' }, s), fala({}, 'ccccccc'), fala({}, 'ccccccc', (v, ex) => { v.vinculos[ex.id].tensao = 95; v.vinculos[ex.id].confianca = 10; v.vinculos[ex.id].proximidade = 15; }), fala({ filhos: [[0, 'feminino', true]] }, 'cccclll'), fala({ eu: 'masculino', ex: 'feminino', filhos: [[1, 'feminino', false]] }, 'cccclll'), fala({ renda: 1500 }, 'lllllll')];
    expect(rs.map(r => r.tipo)).toEqual(['sim', 'troca', 'troca', 'nao', 'troca', 'troca', 'troca']);
    expect(new Set(rs.map(r => r.fala)).size).toBe(rs.length); expect(rs[1].fala).toMatch(/trabalho de noite/);
    for (const d of noites) expect(Object.values(rs[1].contra!.semana)[0][d]).toBe('c');
  });
  it('cada criança fala do que vive, e o bebê não fala', () => {
    const x = separados(), a = arco71(x.v, x.ex.id)!;
    const boa = sente71(x.v, a, x.fs[0], { semana: semanaDe(x.fs, 'cccclll') }), ma = sente71(x.v, a, x.fs[0], { semana: semanaDe(x.fs, 'clclclc') });
    expect(boa.n).toBeGreaterThan(ma.n + 15); expect(ma.fala).toMatch(/tênis|escola|mochila/i); expect(ma.fala).not.toBe(boa.fala);
    const b = separados({ filhos: [[1, 'feminino', true]] }), s = sente71(b.v, arco71(b.v, b.ex.id)!, b.fs[0]);
    expect(s.bebe).toBe(true); expect(s.fala ?? 'Caio').toMatch(/Caio/);
  });
  it('a conversa difícil é a mesma ao reabrir, e cada jeito de falar leva a um fim', () => {
    const { v, ex } = separados(), as = assuntosParaConversar71(v, arco71(v, ex.id)!)[0].id, fins = new Set<string>();
    for (const js of ['opp', 'opo', 'ccc', 'ppp']) {
      let y = executar(v, A({ o: 'casas71', acao: 'conversar', ex: ex.id, assunto: as, onde: 'portao' })).vida;
      for (const j of js) { if (conversa71(y, arco71(y, ex.id)!)!.fim) break; y = executar(y, A({ o: 'casas71', acao: 'dizer', ex: ex.id, como: j as 'o' })).vida; }
      const c = conversa71(y, arco71(y, ex.id)!)!; expect(c.fim).toBeDefined(); fins.add(c.fim!);
      expect(conversa71(reabrirVida(y), arco71(y, ex.id)!)).toEqual(c);
      expect(disponibilidade(y, A({ o: 'casas71', acao: 'conversar', ex: ex.id, assunto: as, onde: 'portao' })).grau).not.toBe('permitido');
    }
    expect(fins.has('acordo')).toBe(true); expect(fins.has('porta')).toBe(true);
  });
  it('a festa é a da família: outra crença, outra festa', () => {
    const { v, ex } = separados(); expect(festas71(v, ex).sua).toMatch(/^o /);
    const a = crencaDe(v); v.crenca14 = { ...a, atual: 'islamismo' }; expect(festas71(v, ex).sua).toBe('o Eid al-Fitr');
  });
});

describe('VIDA 71 · os enteados', () => {
  const comEnteado = (noites: number, outro: 'vivo' | 'morto' = 'vivo') => {
    const v = structuredClone(adulto(36, { semente: 11 })); sozinho(v); v.justica = undefined; v.casas71 = undefined;
    const { p: par } = comParceiro(v, { estagio: 'casamento', anos: 1, idade: 39 }); par.nome = 'Fábio'; par.renda = 4000;
    casasDe71(v).pares[par.id] = { t: v.t, filhos: [{ nome: 'Clara', genero: 'feminino', tNasc: v.t - 125, noites, outro }] };
    anoDasCasas71(v);
    const e = Object.values(v.pessoas).find(p => p.nome === 'Clara' && v.vinculos[p.id]?.parentesco === 'enteado')!;
    return { v, par, e };
  };
  it('chega de verdade: na casa, no save, fora da herança e da sucessão, sem contar como filho seu', () => {
    const { v, par, e } = comEnteado(5);
    expect(e.genitores).toEqual([par.id]); expect(v.vinculos[e.id].convivio).toContain('casa'); expect(portaCasas71(v)).toBe(true);
    const r = reabrirVida(v); expect(r.vinculos[e.id].parentesco).toBe('enteado'); expect(r.pessoas[e.id].genitores).toEqual([par.id]);
    expect(filhos(v).some(f => f.id === e.id)).toBe(true); expect(seusFilhos71(v).some(f => f.id === e.id)).toBe(false);
    const morta = com(v, x => { x.morte = { t: x.t, causa: 'infarto' }; });
    expect(sucessores(morta).some(s => s.pessoa.id === e.id)).toBe(false);
    expect(JSON.stringify(calcularHeranca(v))).not.toContain(e.id);
    expect(pensaoRecebida(v)).toBe(0);
  });
  it('com poucas noites não mora com você; no fim da relação vai embora com quem trouxe', () => {
    const { v, e } = comEnteado(2); expect(v.vinculos[e.id].convivio).not.toContain('casa');
    const y = comEnteado(7, 'morto'); terminar(y.v, y.par, y.v.vinculos[y.par.id], { quem: 'jogador' } as never);
    expect(y.v.vinculos[y.e.id].convivio).not.toContain('casa'); expect(pensaoPaga(y.v)).toBe(0); expect(portaCasas71(y.v)).toBe(false);
  });
  it('se quem trouxe a criança morre, a primeira pergunta é onde ela vai morar', () => {
    const { v, par, e } = comEnteado(7, 'morto');
    v.pessoas[par.id].vivo = false; v.pessoas[par.id].tMorte = v.t; v.casas71!.casos = []; v.t += 12;
    anoDasCasas71(v);
    const k = casosNaTela71(v).find(x => x.f.id === e.id)!; expect(k.id).toBe('e_fica');
    const fica = executar(v, A({ o: 'casas71', acao: 'caso', id: 'e_fica', f: e.id, opcao: 'fica' })).vida; expect(fica.vinculos[e.id].convivio).toContain('casa');
    const vai = executar(v, A({ o: 'casas71', acao: 'caso', id: 'e_fica', f: e.id, opcao: 'vai' })).vida; expect(vai.vinculos[e.id].convivio).not.toContain('casa');
  });
  it('as situações do enteado não têm buraco no texto', () => { expect(new Set(SITUACOES_DO_ENTEADO71.map(s => s.id)).size).toBe(SITUACOES_DO_ENTEADO71.length); expect(new Set(SITUACOES71.map(s => s.id)).size).toBe(SITUACOES71.length); });
});

describe('VIDA 71 · os anos', () => {
  it('doze anos, em quatro vidas: sem repetir antes do prazo, sem quebrar o save, e a casa sempre igual à semana', () => {
    const totais: string[] = [];
    for (const semente of [11, 12, 13, 14]) {
      let { v } = separados({ semente, filhos: [[6, 'masculino', true], [2, 'feminino', true]] });
      const vistos: Record<string, number> = {};
      for (let k = 0; k < 12 && !v.morte; k++) {
        v = responderTudo(avancarAno(v).vida);
        if (v.justica?.prisao) break;
        for (const c of casosNaTela71(v)) {
          expect(`${c.titulo} ${c.texto} ${c.opcoes.map(o => o.rotulo + o.efeito).join(' ')}`).not.toMatch(/undefined|NaN/);
          if (vistos[c.id] !== undefined) expect(k - vistos[c.id]).toBeGreaterThanOrEqual(6);
          vistos[c.id] = k;
          if (k % 3) { const o = c.opcoes.find(q => q.custo === 0)!; v = responderTudo(executar(v, A({ o: 'casas71', acao: 'caso', id: c.id, f: c.f.id, opcao: o.id })).vida); }
        }
        for (const a of v.casas71?.arcos ?? []) for (const f of menores71(v, a)) expect(noitesCa71(a.semana[f.id]) >= 4, `${f.nome} ${a.semana[f.id]}`).toBe(v.vinculos[f.id].convivio.includes('casa'));
        const p = pensoes71(v, 4000); for (const r of p.recebe) for (const id of r.filhos) expect(p.porFilho.some(x => x.id === id)).toBe(false);
      }
      expect(reabrirVida(v).casas71).toEqual(v.casas71);
      expect(JSON.stringify(v.casas71 ?? {}).length).toBeLessThan(9000);
      totais.push(Object.keys(vistos).join(' '));
    }
    console.log(`[VIDA 71 · casas] ${totais.join(' | ')}`);
    expect(new Set(totais).size).toBeGreaterThan(1); expect(totais.some(t => t.split(' ').length >= 4)).toBe(true);
  }, 400000);
  it('a morte do ex traz as crianças; a prisão suspende e a volta recomeça', () => {
    const { v, ex, fs } = separados({ filhos: [[9, 'masculino', false]] });
    anoDasCasas71(v); expect(v.casas71!.arcos).toHaveLength(1);
    const m = com(v, x => { x.pessoas[ex.id].vivo = false; x.t += 12; anoDasCasas71(x); });
    expect(m.vinculos[fs[0].id].convivio).toContain('casa'); expect(m.casas71!.arcos).toHaveLength(0);
    const s = com(v, x => { x.justica = { prisao: { regime: 'fechado' } } as never; anoDasCasas71(x); });
    expect(s.casas71!.arcos[0].suspensa).toBe('prisao');
    s.justica = undefined; anoDasCasas71(s); expect(s.casas71!.arcos[0].suspensa).toBeUndefined();
  });
  it('antes do divórcio, quem se separou é desquitado; hoje, divorciado', () => {
    expect(situacaoAfetiva(separados({ ano: 1930 }).v)).toBe('desquitada'); expect(situacaoAfetiva(separados().v)).toBe('divorciada');
  });
  it('mudar de cidade troca a semana por fins de semana ou férias, e diz', () => {
    const { v, ex, fs } = separados(); anoDasCasas71(v);
    v.pessoas[ex.id].municipioId = 'pt:lisboa'; anoDasCasas71(v);
    const a = arco71(v, ex.id)!; expect(a.visita?.[fs[0].id]).toBe('metade'); expect(v.casas71!.diario.some(d => /cidades diferentes/.test(d.texto))).toBe(true);
    expect(Object.values(v.pessoas).filter(p => p.nome === 'Caio' && idadePessoa(v, p) === 10)).toHaveLength(1);
  });
});
