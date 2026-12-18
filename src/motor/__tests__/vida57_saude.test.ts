/**
 * VIDA 57 · fase 11: a saúde com histórico. A fila com e sem plano (e a carência do que já tinha nome), a sequela que
 * fecha o portão, a lesão curada que não volta igual, o prontuário com data, o tratamento em etapas e os dois casos.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { nova, viver, viverAte } from './ajuda';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { anoDe } from '../tempo';
import type { Acao } from '../acoes';
import { disponibilidade, executar } from '../acoes';
import type { Condicao, Vida } from '../tipos';
import { ocupacao } from '../dados/ocupacoes';
import { elegibilidade } from '../sistemas/trabalho';
import { disponibilidadePerseguir } from '../sistemas/perseguir';
import { lesaoAtiva, lesionar, processarLesoes } from '../sistemas/lesoes';
import { portaoBemDito57 } from '../v57/portoes/portao57';
import { portoes57 } from '../v57/portoes/registro57';
import { avisoDoPlano57, casoDaSaude57, classeDoRegistro57, dispSaude57, etapa57, fazerSaude57, filaPublica57, precoDoPlano57, prontuario57, semDireitoARede57, sequelaNaVaga57, sequelas57, viradaDaSaude57 } from '../v57/saude/prontuario57';

const cond = (v: Vida, id: string, nome: string, o: Partial<Condicao> = {}): Condicao => ({ id, nome, tInicio: v.t - 24, cronica: true, gravidade: 2, tratando: false, diagnosticada: true, tDiagnostico: v.t - 12, ...o });
const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const P = (saida: string): Acao => ({ tipo: 'personalizar', op: { o: 'saude57', acao: 'caso', saida } } as unknown as Acao);
/** Um ano a mais, só com a virada da saúde (sem o resto do ano decidir o tratamento por conta própria). */
const virar = (v: Vida, anos = 1) => { let x = v; for (let k = 0; k < anos; k++) x = com(x, y => { y.t += 12; viradaDaSaude57(y); }); return x; };

describe('VIDA 57 · a fila e o plano', () => {
  it('a rede pública diz a espera em meses; o câncer passa na frente', () => {
    const v = adulto(40, { semente: 5701 });
    expect(filaPublica57(v, 'diabetes')).toMatchObject({ meses: 10 });
    expect(filaPublica57(v, 'cancer')).toMatchObject({ meses: 4 });
    expect(filaPublica57(v, 'diabetes').porque).toMatch(/fila/);
    expect(semDireitoARede57(v)).toBe(false);
  });

  it('contratar o plano com doença que já tinha nome: carência de 24 meses, dita antes; depois dela, o plano cobre', () => {
    const base = com(adulto(40, { semente: 5702 }), x => { x.financas.planoDeSaude = false; x.corpo.condicoes = [cond(x, 'diabetes', 'diabetes')]; x.processos = []; });
    expect(avisoDoPlano57(base)).toMatch(/diabetes só passa a ser coberta em 24 meses/);
    const v = executar(base, { tipo: 'plano_saude', ativo: true } as Acao).vida;
    expect(v.financas.planoDeSaude).toBe(true);
    expect(v.saude57).toMatchObject({ planoDesde: base.t, carencia: ['diabetes'] });
    // Antes desta versão, o plano tratava tudo no dia da assinatura. Agora espera.
    expect(v.corpo.condicoes[0].tratando).toBe(false);
    const p = prontuario57(v);
    expect(p.emUso[0]).toMatchObject({ id: 'diabetes', estado: 'carencia' });
    expect(p.emUso[0].nota).toMatch(/coberta em 24 meses/);
    expect(p.plano!.carencia.map(c => c.nome)).toEqual(['diabetes']);
    const um = virar(v);
    expect(um.corpo.condicoes[0].tratando).toBe(false);
    expect(prontuario57(um).emUso[0].nota).toMatch(/coberta em 12 meses/);
    const dois = virar(um);
    expect(dois.corpo.condicoes[0].tratando).toBe(true);
    expect(dois.saude57!.carencia).toBeUndefined();
    expect(dois.biografia.some(e => /Acabou a carência do plano: o tratamento de diabetes/.test(e.texto))).toBe(true);
  });

  it('sem doença com nome, o plano cobre desde o primeiro mês; quem já tratava pela rede pública segue tratando', () => {
    const limpo = com(adulto(35, { semente: 5703 }), x => { x.financas.planoDeSaude = false; x.corpo.condicoes = []; });
    expect(avisoDoPlano57(limpo)).toMatch(/desde o primeiro mês/);
    const v = executar(limpo, { tipo: 'plano_saude', ativo: true } as Acao).vida;
    expect(v.saude57!.carencia).toBeUndefined();
    const tratando = com(limpo, x => { x.corpo.condicoes = [cond(x, 'hipertensao', 'pressão alta', { tratando: true, tTratamento: x.t - 6 })]; });
    const w = executar(tratando, { tipo: 'plano_saude', ativo: true } as Acao).vida;
    expect(w.corpo.condicoes[0].tratando).toBe(true);
    expect(w.saude57!.carencia).toBeUndefined();
  });

  it('cancelar o plano apaga a carência; o plano de antes desta versão não tem carência por cumprir', () => {
    const v = com(adulto(40, { semente: 5704 }), x => { x.financas.planoDeSaude = true; x.corpo.condicoes = [cond(x, 'diabetes', 'diabetes', { tratando: true })]; x.saude57 = undefined; });
    const depois = virar(v);
    expect(depois.saude57!.carencia).toBeUndefined();
    expect(depois.corpo.condicoes[0].tratando).toBe(true);
    const cancelou = virar(com(depois, x => { x.financas.planoDeSaude = false; x.saude57!.carencia = ['diabetes']; }));
    expect(cancelou.saude57!.planoDesde).toBeUndefined();
    expect(cancelou.saude57!.carencia).toBeUndefined();
  });

  it('o preço de hoje e o da próxima faixa de idade (o reajuste dito antes)', () => {
    const v = adulto(40, { semente: 5705 });
    const p = precoDoPlano57(v);
    expect(p.proxima).toMatchObject({ aos: 49 });
    expect(p.proxima!.valor).toBeGreaterThan(p.hoje);
    expect(precoDoPlano57(adulto(62, { semente: 5705 })).proxima).toBeUndefined();
  });

  it('Brasil antes de 1990, sem carteira assinada: o instituto não atende e a espera dobra; com carteira, a fila de sempre', () => {
    let v = viverAte(nova({ semente: 5706, ano: 1955, municipioId: 'recife-pe' }), 28);
    for (let s = 5707; v.morte; s++) v = viverAte(nova({ semente: s, ano: 1955, municipioId: 'recife-pe' }), 28);
    expect(anoDe(v.t)).toBeLessThan(1990);
    const sem = com(v, x => { x.trabalho.atual = undefined; x.trabalho.aposentadoria = undefined; });
    expect(semDireitoARede57(sem)).toBe(true);
    const f = filaPublica57(sem, 'diabetes');
    expect(f.porque).toMatch(/Sem carteira assinada/);
    const comCarteira = com(sem, x => { x.trabalho.atual = { ocupacaoId: 'pedreiro', empregador: 'Obra', contrato: 'clt', salario: 1000, tInicio: x.t - 12, desempenho: 60 } as never; });
    expect(semDireitoARede57(comCarteira)).toBe(false);
    expect(f.meses).toBe(filaPublica57(comCarteira, 'diabetes').meses * 2);
    // Antes da lei dos planos (1998), o contrato excluía de vez a doença que já existia.
    const doente = com(sem, x => { x.corpo.condicoes = [cond(x, 'diabetes', 'diabetes')]; });
    expect(avisoDoPlano57(doente)).toMatch(/fica de fora, para sempre/);
  });
});

describe('VIDA 57 · a sequela fecha o portão', () => {
  const comSequelaDeLesao = (semente: number) => {
    const v = com(adulto(28, { semente }), x => { x.fatos['sequela_lesao'] = x.t; x.saude57 = { lesao: { parte: 'o joelho direito', gravidade: 3, t: x.t - 14 } }; });
    return virar(v);
  };

  it('a lesão grave mal cuidada vira sequela com nome, e fecha o esporte e a farda (o motivo é dito)', () => {
    const v = comSequelaDeLesao(5710);
    expect(sequelas57(v)).toMatchObject([{ id: 'articulacao', parte: 'o joelho direito' }]);
    expect(v.biografia.some(e => /Ficou sequela da lesão \(o joelho direito\): o corpo nunca mais foi o mesmo\. Isso fecha o esporte de alto rendimento e o teste físico das carreiras de farda\./.test(e.texto))).toBe(true);
    const farda = elegibilidade(v, ocupacao('aluno_bombeiro'));
    expect(farda.grau).toBe('requisito');
    expect(farda.motivo).toMatch(/A lesão antiga \(o joelho direito, \d{4}\) deixou sequela: o teste físico reprova/);
    const teste = disponibilidadePerseguir(v, { tipo: 'perseguir', oque: 'pedir_teste', valor: 'futebol' } as never);
    expect(teste.grau).toBe('requisito');
    expect(teste.motivo).toMatch(/exame médico reprova para o esporte de alto rendimento/);
    // O que não pede o corpo segue aberto pelo mesmo critério de antes.
    expect(sequelaNaVaga57(v, ocupacao('tecnico_publico'))).toBeUndefined();
    expect(sequelaNaVaga57(v, ocupacao('pedreiro'))).toBeUndefined();
    // Uma vez só: outra virada não duplica.
    expect(sequelas57(virar(v)).length).toBe(1);
  });

  it('a coluna sem tratar por cinco anos fica comprometida e tira o serviço pesado; quem está no ofício sente no trabalho', () => {
    const v0 = com(adulto(35, { semente: 5711 }), x => {
      x.corpo.condicoes = [cond(x, 'coluna', 'problema de coluna', { gravidade: 1, tDiagnostico: x.t - 12 })];
      x.trabalho.atual = { ocupacaoId: 'pedreiro', empregador: 'Obra', contrato: 'clt', salario: 2400, tInicio: x.t - 36, desempenho: 70 } as never;
    });
    expect(sequelas57(virar(v0, 3))).toEqual([]);
    const v = virar(v0, 4);
    expect(sequelas57(v).map(s => s.id)).toEqual(['coluna']);
    expect(v.trabalho.atual!.desempenho).toBe(58);
    expect(v.biografia.some(e => /O corpo já não acompanha o ofício/.test(e.texto))).toBe(true);
    const semEmprego = com(v, x => { x.trabalho.atual = undefined; });
    expect(elegibilidade(semEmprego, ocupacao('pedreiro'))).toMatchObject({ grau: 'requisito' });
    expect(elegibilidade(semEmprego, ocupacao('pedreiro')).motivo).toMatch(/exame de admissão reprova para serviço pesado/);
    expect(sequelaNaVaga57(v, ocupacao('musico_noite'))).toBeUndefined();
    // Quem trata a coluna não chega a isso.
    const tratando = com(v0, x => { x.corpo.condicoes[0].tratando = true; });
    expect(sequelas57(virar(tratando, 8))).toEqual([]);
  });

  it('o registro de portões diz o que a sequela fechou, com o motivo', () => {
    const p = portoes57(comSequelaDeLesao(5712)).find(q => q.area === 'Saúde')!;
    expect(p).toMatchObject({ id: 'sequela:articulacao', estado: 'nao_existe', onde: 'Você › Saúde' });
    expect(p.motivo).toMatch(/Sequela de lesão \(o joelho direito, desde \d{4}\)/);
    expect(portaoBemDito57(p)).toBe(true);
  });
});

describe('VIDA 57 · a lesão tem estado', () => {
  const serie = (semente: number, intervalo: number, vezes: number) => {
    let v = adulto(24, { semente });
    const r = criarRng(semente);
    const partes: { parte: string; t: number }[] = [];
    for (let k = 0; k < vezes; k++) {
      v = com(v, x => {
        lesionar(x, r, 2, 'pratica');
        const c = lesaoAtiva(x)!;
        partes.push({ parte: c.lesao.parte, t: x.t });
        c.lesao.cuidado = 'fisio'; c.lesao.tFim = x.t + 3; x.t += intervalo;
        processarLesoes(x, r);
        expect(lesaoAtiva(x)).toBeUndefined();
      });
    }
    return { v, partes };
  };

  it('a lesão curada não reaparece igual: o mesmo lugar não machuca de novo em menos de oito anos', () => {
    for (const semente of [5720, 5721, 5722]) {
      const { v, partes } = serie(semente, 24, 6);
      for (let a = 0; a < partes.length; a++) for (let b = a + 1; b < partes.length; b++) if (partes[a].parte === partes[b].parte) expect(partes[b].t - partes[a].t, `${partes[a].parte} voltou cedo`).toBeGreaterThanOrEqual(96);
      expect(prontuario57(v).registros.filter(x => x.tipo === 'lesao').length).toBeGreaterThanOrEqual(6);
    }
  });

  it('no extremo (uma lesão séria por ano), nunca é a mesma duas vezes seguidas, todas as partes passam antes de uma repetir, e a volta é dita como volta', () => {
    for (const semente of [5723, 5724, 5725]) {
      const { v, partes } = serie(semente, 12, 7);
      for (let k = 1; k < partes.length; k++) expect(partes[k].parte).not.toBe(partes[k - 1].parte);
      expect(new Set(partes.slice(0, 4).map(p => p.parte)).size).toBe(4);
      const repetidas = partes.filter((p, k) => partes.slice(0, k).some(q => q.parte === p.parte)).length;
      expect(repetidas).toBe(3);
      expect(v.biografia.filter(e => /É a segunda vez no mesmo lugar, e o corpo não esqueceu a primeira/.test(e.texto)).length).toBe(repetidas);
    }
  });
});

describe('VIDA 57 · o prontuário', () => {
  it('cada registro tem data, idade e tipo; o mais recente vem primeiro', () => {
    expect(classeDoRegistro57('Um check-up mostrou a pressão no limite.')).toBe('exame');
    expect(classeDoRegistro57('Operou as cordas vocais. Dois meses depois, a voz estava de volta.')).toBe('cirurgia');
    expect(classeDoRegistro57('Passou mal de repente e foi parar no pronto-socorro: a pressão nas alturas.')).toBe('internacao');
    expect(classeDoRegistro57('Machucou-se jogando: o tornozelo. Coisa de meses.')).toBe('lesao');
    expect(classeDoRegistro57('Parou o tratamento de diabetes.')).toBe('tratamento');
    expect(classeDoRegistro57('O médico deu nome ao que o corpo sentia: diabetes.')).toBe('diagnostico');
    let comRegistro = 0;
    for (let s = 5730; s < 5742; s++) {
      const v = viver(adulto(45, { semente: s }), 12);
      const p = prontuario57(v);
      for (let k = 1; k < p.registros.length; k++) expect(p.registros[k - 1].t).toBeGreaterThanOrEqual(p.registros[k].t);
      for (const r of p.registros) { expect(r.ano).toBe(anoDe(r.t)); expect(r.texto.length).toBeGreaterThan(5); }
      expect(p.registros.length).toBe(v.biografia.filter(e => e.tema === 'saude').length);
      for (const u of p.emUso) expect(u.nota.length).toBeGreaterThan(10);
      if (p.registros.length) comRegistro++;
    }
    expect(comRegistro).toBeGreaterThanOrEqual(6);
  }, 400000);

  it('o tratamento longo é dito em etapas, com os meses de adesão e o que vem depois', () => {
    const v = com(adulto(50, { semente: 5743 }), x => { x.corpo.condicoes = [cond(x, 'cancer', 'câncer', { gravidade: 3, tratando: true, tTratamento: x.t - 3 })]; });
    expect(etapa57(v, v.corpo.condicoes[0])).toMatchObject({ nome: 'Cirurgia e primeiros ciclos', n: 1, de: 4, meses: 3, proxima: 'Quimioterapia em 3 meses' });
    const depois = com(v, x => { x.corpo.condicoes[0].tTratamento = x.t - 20; });
    expect(etapa57(depois, depois.corpo.condicoes[0])).toMatchObject({ nome: 'Acompanhamento a cada três meses', n: 3 });
    const parado = com(v, x => { x.corpo.condicoes[0].tratando = false; x.corpo.condicoes[0].abandono = { t: x.t - 12, meses: 3, vezes: 1 }; });
    expect(etapa57(parado, parado.corpo.condicoes[0])).toBeUndefined();
    expect(prontuario57(parado).emUso[0]).toMatchObject({ estado: 'parado' });
    expect(prontuario57(parado).emUso[0].nota).toMatch(/Tratamento parado desde \d{4}/);
    expect(prontuario57(v).emUso[0].nota).toMatch(/etapa 1 de 4\), há 3 meses\. Depois: Quimioterapia em 3 meses\./);
  });
});

describe('VIDA 57 · os casos da saúde', () => {
  const comNegativa = (semente: number, conta = 50000) => com(adulto(45, { semente }), x => {
    x.financas.planoDeSaude = true; x.financas.conta = conta; x.processos = [];
    x.corpo.condicoes = [cond(x, 'diabetes', 'diabetes', { tratando: false })];
    x.saude57 = { planoDesde: x.t - 60, caso: { id: 'negativa', cond: 'diabetes', t: x.t } };
  });

  it('a negativa do plano: três saídas com o efeito dito antes; pagar sai da conta; a fila abre com os meses ditos', () => {
    const v = comNegativa(5750);
    const caso = casoDaSaude57(v)!;
    expect(caso.saidas.map(s => s.id)).toEqual(['recorrer', 'pagar', 'publica']);
    for (const s of caso.saidas) expect(s.efeito.length).toBeGreaterThan(20);
    expect(caso.saidas[1].efeito).toMatch(/R\$\s?6\.000/);
    const pagou = executar(v, P('pagar')).vida;
    expect(pagou.financas.conta).toBe(v.financas.conta - 6000);
    expect(pagou.corpo.condicoes[0].tratando).toBe(true);
    expect(pagou.saude57!.caso).toBeUndefined();
    expect(pagou.saude57!.negativas).toBe(1);
    const fila = executar(v, P('publica')).vida;
    expect(fila.corpo.condicoes[0].tratando).toBe(false);
    expect(fila.processos).toMatchObject([{ tipo: 'tratamento', condicaoId: 'diabetes', tFim: v.t + 10, rede: 'sus' }]);
    expect(prontuario57(fila).emUso[0].nota).toMatch(/10 meses até começar/);
    // Sem dinheiro, pagar não abre (com o número).
    const pobre = comNegativa(5750, 100);
    expect(dispSaude57(pobre, { o: 'saude57', acao: 'caso', saida: 'pagar' })).toMatchObject({ grau: 'requisito' });
    expect(disponibilidade(v, P('inventada')).grau).toBe('impossivel');
  });

  it('reclamar: sete em dez vezes o plano é obrigado a cobrir (simulação de 300 vidas)', () => {
    let cobriu = 0;
    for (let s = 0; s < 300; s++) {
      const v = com(comNegativa(5751), x => { x.id = `neg${s}`; });
      const d = com(v, x => { fazerSaude57(x, { o: 'saude57', acao: 'caso', saida: 'recorrer' }); });
      if (d.corpo.condicoes[0].tratando) cobriu++; else expect(d.processos.some(p => p.tipo === 'tratamento')).toBe(true);
    }
    console.log(`[VIDA 57 · saúde] reclamou da negativa: o plano cobriu em ${cobriu} de 300`);
    expect(cobriu / 300).toBeGreaterThan(0.62);
    expect(cobriu / 300).toBeLessThan(0.78);
  }, 900000);

  it('a voz: seguir cantando fecha o palco em metade das vezes; parar seis meses devolve a voz', () => {
    const cantor = (id: string) => com(adulto(34, { semente: 5752 }), x => {
      x.id = id; x.financas.conta = 40000;
      x.trabalho.atual = { ocupacaoId: 'musico_noite', empregador: 'Bar', contrato: 'autonomo', salario: 3000, tInicio: x.t - 96, desempenho: 60 } as never;
      x.saude57 = { caso: { id: 'voz', t: x.t } };
    });
    let fechou = 0;
    for (let s = 0; s < 200; s++) {
      const d = com(cantor(`voz${s}`), x => { fazerSaude57(x, { o: 'saude57', acao: 'caso', saida: 'seguir' }); });
      if (sequelas57(d).some(q => q.id === 'voz')) { fechou++; expect(sequelaNaVaga57(d, ocupacao('musico_noite'))).toMatch(/voz ficou comprometida/); }
    }
    console.log(`[VIDA 57 · saúde] seguiu cantando: a voz foi embora em ${fechou} de 200`);
    expect(fechou).toBeGreaterThan(80);
    expect(fechou).toBeLessThan(120);
    const parou = executar(cantor('vozp'), P('parar')).vida;
    expect(sequelas57(parou)).toEqual([]);
    expect(parou.financas.conta).toBe(40000 - 18000);
    expect(casoDaSaude57(parou)).toBeUndefined();
  }, 900000);

  it('trinta vidas por quarenta anos: nenhum erro, no máximo um caso a cada cinco anos, e a carência nunca sobra sem plano', () => {
    let casos = 0;
    for (let s = 5760; s < 5790; s++) {
      let v = adulto(30, { semente: s });
      let ultimo = -99;
      for (let k = 0; k < 40 && !v.morte; k++) {
        v = viver(v, 1);
        const x = v.saude57;
        if (x?.caso && x.casoAno !== ultimo) { expect(x.casoAno! - ultimo).toBeGreaterThanOrEqual(5); ultimo = x.casoAno!; casos++; }
        if (!v.financas.planoDeSaude && !v.morte) expect(x?.carencia).toBeUndefined();
        if (x?.caso && !v.morte) { const c = casoDaSaude57(v); if (c) { const pode = c.saidas.find(q => dispSaude57(v, { o: 'saude57', acao: 'caso', saida: q.id }).grau === 'permitido')!; v = executar(v, P(pode.id)).vida; expect(v.saude57!.caso).toBeUndefined(); } }
        prontuario57(v);
      }
    }
    console.log(`[VIDA 57 · saúde] 30 vidas × 40 anos: ${casos} casos de saúde abertos`);
  }, 900000);
});
