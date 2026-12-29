/**
 * VIDA 70 · A MONTAGEM DE UMA VIDA DESAFIO. A pessoa nasce e vive ano a ano pelo próprio jogo até a idade do desafio
 * (cada decisão pela primeira opção livre, como em `v57/dev`); depois, a situação do desafio é posta com as peças que
 * o jogo já tem. É um gerador: devolve a cada ano vivido, para a tela mostrar o andamento sem travar.
 */
import type { Divida, Pessoa, Vida } from '../tipos';
import { DESAFIOS70, desafio70, type Desafio70 } from '../dados/desafios70';
import { criarVida } from '../criacao';
import { avancarAno } from '../ano';
import { executar } from '../acoes';
import { escrever, filhos, idade, idadePessoa, irmaos, mae, pai, parceiro, vinculosVivos } from '../nucleo';
import { criarPessoa, vincular } from '../pessoas';
import { rngDe, type Rng } from '../rng';
import { anoDe } from '../tempo';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { modeloMoradia } from '../dados/bens';
import { garantirFrente } from '../sistemas/frentes';
import { entrarNaBase, profissionalizar } from '../sistemas/esporte';
import { clubesNaDivisao } from '../sistemas/ligas';
import { parcelaPrice } from '../sistemas/dinheiro';
import { paisesVisitados70 } from '../sistemas/verificar70';
import { montar71, NAO_COUBE71, serve71 } from '../v71/desafiosMontar71';
import { novaPropriedade, povoar, valorDaPropriedade } from '../v18/rural/fazenda18';
import { arrumarPassado74, PILOTO74 } from '../v74/passadoDesafio74';
import { ganchosEmOrdemFixa71 } from '../sistemas/ganchosDoAno39';

export const ANO_DO_DESAFIO70 = 2026;

/** VIDA 74: o piloto diz não ao que abriria outra história (a farda, a política, o esquema); no resto, a primeira opção livre. */
const RECUSA74 = /^(nao|recusar|agora_nao)(_|$)/;
const viver = (v: Vida): Vida => {
  for (let k = 0; k < 12 && v.momento && !v.morte; k++) { const livres = v.momento.opcoes.filter(o => !o.bloqueio); v = executar(v, { tipo: 'decidir', opcaoId: ((idade(v) >= 16 ? livres.find(o => RECUSA74.test(o.id)) : undefined) ?? livres[0] ?? v.momento.opcoes[0]).id }).vida; }
  return v;
};
/** O que o piloto não pode ter feito, para a situação caber. */
function serve(v: Vida, d: Desafio70): boolean {
  if (v.morte || v.justica?.prisao || v.justica?.processo) return false;
  if (d.nova) return serve71(v, d.id);
  // VIDA 74: quem diz não ter ninguém não pode ter três irmãos, e a casa de uma herdeira só não se divide.
  if ((d.id === 'zero' || d.id === 'herdeira') && irmaos(v).length) return false;
  if (d.id === 'fazenda' && (filhos(v).length || parceiro(v))) return false;
  if (d.id === 'estrada' && filhos(v).length > 3) return false;
  const jovem = d.id !== 'fazenda' && d.id !== 'estrada';
  return !jovem || (!filhos(v).length && parceiro(v)?.vin.romance?.estagio !== 'casamento');
}
export function perder(v: Vida, p: Pessoa, anos: number): void {
  p.vivo = false; p.tMorte = Math.max(p.tNasc + 12, v.t - anos * 12);
  const x = v.vinculos[p.id];
  if (x) x.convivio = [];
}
export function solteiro(v: Vida): void { for (const x of Object.values(v.vinculos)) if (x.romance) { x.romance = undefined; x.convivio = x.convivio.filter(c => c !== 'casa'); } }
export function divida(v: Vida, saldo: number, jurosMes: number, prazo: number, descricao: string, tipo: Divida['tipo'], bemId?: string): void {
  v.financas.dividas.push({ id: `d${v.seq++}`, tipo, saldo, jurosMes, parcela: Math.round(parcelaPrice(saldo, jurosMes, prazo)), descricao, tInicio: v.t, prazo, ...(bemId ? { bemId } : {}) });
}
export function semTrabalho(v: Vida): void { v.trabalho.atual = undefined; v.trabalho.desempregadoDesde = v.t; v.educacao.matricula = undefined; }
/** O trabalho de antes, no lugar do que o piloto tiver feito nesses anos (a experiência vai junto). */
export function trabalhou(v: Vida, id: string, empregador: string, tInicio: number, tFim: number, motivo: string): void {
  const oc = ocupacaoOuNula(id);
  if (!oc) return;
  v.trabalho.historico = [...v.trabalho.historico.filter(e => e.tFim <= tInicio || e.tInicio >= tFim), { ocupacaoId: id, empregador, salario: oc.salario, tInicio, tFim, desempenho: 60, contrato: oc.contrato, municipioId: v.moradia.municipioId, carga: 'integral' as const, motivo }].sort((a, b) => a.tInicio - b.tInicio);
  v.trabalho.experiencia[oc.trilha] = Math.max(v.trabalho.experiencia[oc.trilha] ?? 0, tFim - tInicio);
}
export function morar(v: Vida, m: Vida['moradia']): void { v.moradia = m; for (const x of Object.values(v.vinculos)) if (m.tipo !== 'propria') x.convivio = x.convivio.filter(c => c !== 'casa'); }
export const contar = (v: Vida, texto: string, tema: Parameters<typeof escrever>[1]['tema'], pessoas?: string[]) => escrever(v, { texto, relevancia: 'marco', tema, ...(pessoas ? { pessoas } : {}) });
export function crianca(v: Vida, r: Rng, i: number, genero: Pessoa['genero'], outro?: string): Pessoa {
  const p = criarPessoa(v, r, { idade: i, genero, municipioId: v.moradia.municipioId, sobrenome: v.eu.sobrenome });
  p.genitores = ['eu', ...(outro ? [outro] : [])];
  const x = vincular(v, p, { parentesco: 'filho', origem: 'familia', proximidade: 70, convivio: i < 20 ? ['casa'] : [] });
  x.tInicio = p.tNasc;
  return p;
}

function montar(v: Vida, d: Desafio70): void {
  const r = rngDe(v.id, 'desafio70', d.id), mun = v.moradia.municipioId;
  v.momento = null; v.caminhos.pendente = undefined; v.caminhos.processo = undefined; v.fila = [];
  const e: NonNullable<Vida['desafio70']> = { id: d.id, desde: v.t };
  if (d.id !== 'primeira') { v.financas.dividas = []; v.financas.negativado = false; }
  if (d.nova) montar71(v, r, e, d);
  else switch (d.id) {
    case 'primeira': break;
    case 'garagem': {
      const f = garantirFrente(v, 'musica'); f.habilidade = Math.max(f.habilidade, 48); f.interesse = 85; f.meses = Math.max(f.meses, 48);
      v.financas.conta = 600;
      contar(v, 'Colou uma folha na porta da garagem: "ensaio às cinco". Embaixo, alguém escreveu: "por quê?".', 'lazer'); break;
    }
    case 'zero': {
      // VIDA 74: morreram os pais e os avós. Os tios existem, longe, e nunca ligaram (antes, treze parentes morriam de uma vez).
      for (const { p, vin } of vinculosVivos(v)) {
        if (p.id === mae(v)?.id) perder(v, p, 4); else if (p.id === pai(v)?.id) perder(v, p, 1); else if (vin.parentesco === 'avo') perder(v, p, 6);
        else if (vin.parentesco && !p.especie) { vin.proximidade = Math.min(8, vin.proximidade); vin.convivio = []; }
        else if (p.especie) perder(v, p, 1);
        else vin.proximidade = Math.min(30, vin.proximidade);
      }
      solteiro(v); semTrabalho(v);
      v.financas.bens = []; v.financas.conta = 300;
      morar(v, { tipo: 'republica', municipioId: mun, modeloId: 'republica', aluguel: 550, padrao: 2, tInicio: v.t });
      contar(v, 'Alugou o quarto dos fundos de dona Odete. Chegou com uma mochila, o dinheiro de uma semana e ninguém para avisar que tinha chegado.', 'lugar'); break;
    }
    case 'herdeira': {
      for (const { p, vin } of vinculosVivos(v)) if (['pai', 'mae', 'padrasto', 'madrasta'].includes(vin.parentesco ?? '')) perder(v, p, 1);
      solteiro(v); semTrabalho(v);
      const m = modeloMoradia('mansao')!, id = `im${v.seq++}`;
      v.financas.bens = [{ id, tipo: 'imovel', modeloId: 'mansao', nome: 'mansão da família', valor: Math.round(m.preco * 0.55), tCompra: v.t - 12, municipioId: mun, estado: 82, herdado: true, dono: 'eu', historia: [{ t: v.t - 12, texto: 'Herdada dos pais.' }] }];
      morar(v, { tipo: 'propria', municipioId: mun, imovelId: id, modeloId: 'mansao', aluguel: 0, padrao: 5, tInicio: v.t - 240 });
      v.financas.conta = 90000;
      divida(v, 80000, 0.007, 180, 'Hipoteca da mansão', 'financiamento_imovel', id);
      divida(v, 25000, 0.01, 96, 'Empréstimo da reforma do telhado', 'emprestimo');
      divida(v, 10000, 0.011, 36, 'Empréstimo que seu pai deixou', 'emprestimo');
      contar(v, 'Herdou a mansão da família e as três dívidas que vieram com ela.', 'dinheiro'); e.alvo = id; break;
    }
    case 'recomeco': {
      solteiro(v); semTrabalho(v); v.financas.bens = []; v.financas.conta = 800;
      const ex = criarPessoa(v, r, { idade: 28, genero: 'feminino', municipioId: mun });
      const vx = vincular(v, ex, { origem: 'romance', proximidade: 28, estagio: 'conhecido' });
      vx.tInicio = v.t - 120; vx.tensao = 35; vx.romance = { estagio: 'ex', tEstagio: v.t - 60, tInicio: v.t - 120, envolvimento: 10 };
      const f = crianca(v, r, 7, 'feminino', ex.id), vf = v.vinculos[f.id];
      vf.proximidade = 12; vf.confianca = 15; vf.convivio = [];
      v.justica = { antecedentes: [{ t: v.t - 74, categoria: 'violencia', desfecho: 'prisao', anos: 6 }], tSaida: v.t };
      v.trabalho.historico = []; trabalhou(v, 'pedreiro', 'por conta própria', v.t - 120, v.t - 74, 'foi preso');
      v.fatos['esteve_preso'] = v.t - 72;
      morar(v, { tipo: 'cedida', municipioId: mun, aluguel: 0, padrao: 1, tInicio: v.t });
      contar(v, `Saiu depois de seis anos. ${f.nome} tinha um ano quando a porta fechou; agora tem sete.`, 'filhos', [f.id]); e.alvo = f.id; break;
    }
    case 'ultima': {
      semTrabalho(v);
      const f = garantirFrente(v, 'futebol'); f.habilidade = 80; f.interesse = 90; f.meses = Math.max(f.meses, 220);
      const c = clubesNaDivisao(v, 3, undefined, 'BR').find(x => x.cidade === mun) ?? clubesNaDivisao(v, 3, undefined, 'BR')[0];
      v.caminhos.esporte = undefined; v.trabalho.historico = []; const antes74 = v.biografia.length;
      entrarNaBase(v, 'futebol', c.cidade, c.nome); profissionalizar(v, r, 3);
      const s = v.caminhos.esporte as Vida['caminhos']['esporte'];
      if (s) { s.tInicio = v.t - 12 * 17; s.tFase = v.t - 12 * 14; s.lesoes = 2; s.espaco = 'reserva'; s.contratoAte = v.t + 12; s.reputacao = 42; }
      v.biografia.length = antes74; // a base e o primeiro contrato são de vinte anos antes (`passadoDesafio74`)
      v.financas.conta = Math.max(v.financas.conta, 60000);
      contar(v, 'Voltou da segunda cirurgia no joelho. O contrato vai até o fim do ano, e a vaga é no banco.', 'trabalho'); break;
    }
    case 'fazenda': {
      const par = parceiro(v)?.p ?? (() => { const p = criarPessoa(v, r, { idade: 45, genero: 'masculino', municipioId: mun }); const x = vincular(v, p, { origem: 'romance', proximidade: 80 }); x.tInicio = v.t - 220; x.romance = { estagio: 'casamento', tEstagio: v.t - 200, tInicio: v.t - 220, envolvimento: 80 }; return p; })();
      perder(v, par, 1);
      while (filhos(v).filter(p => p.vivo).length < 2) { const n = filhos(v).length; crianca(v, r, n ? 12 : 16, n ? 'feminino' : 'masculino', par.id); }
      semTrabalho(v); v.trabalho.historico = []; trabalhou(v, 'produtor_rural', 'por conta própria', v.t - 180, v.t - 1, 'a fazenda ficou só com você');
      const p = novaPropriedade(v, r, 'pecuaria', 300, mun, 'heranca'); povoar(p, r, anoDe(v.t), 0.8);
      const gado = p.rebanhos.find(x => x.especie.startsWith('gado')) ?? p.rebanhos[0]; if (gado) { gado.cabecas = 200; gado.sanidade = 55; }
      p.admin29 = 'voce';
      for (const t of p.talhoes) if (t.cultura === 'eucalipto') { t.ano = anoDe(v.t) - 4; t.ha = 6; }
      const id = `im${v.seq++}`, valor = valorDaPropriedade(p, anoDe(v.t));
      v.financas.bens = [{ id, tipo: 'imovel', modeloId: 'sitio', nome: p.nome, valor, tCompra: v.t - 180, municipioId: mun, estado: 66, bairro: 'na zona rural', dono: 'eu', historia: [{ t: v.t - 180, texto: 'Comprada pelo casal.' }], rural: p }];
      morar(v, { tipo: 'propria', municipioId: mun, imovelId: id, modeloId: 'sitio', aluguel: 0, padrao: 3, tInicio: v.t - 180 });
      v.financas.conta = 80000; v.financas.estilo = 'modesto'; e.base = 480000; e.alvo = id;
      divida(v, e.base, 0.007, 120, `Dívida de ${p.nome} no banco`, 'emprestimo');
      contar(v, `${par.nome} morreu no ano passado. Ficaram ${p.nome}, os filhos e a dívida no banco.`, 'perda', [par.id]); break;
    }
    case 'estrada': {
      while (filhos(v).filter(p => p.vivo).length < 3) { const n = filhos(v).length; crianca(v, r, 36 - n * 4, n % 2 ? 'masculino' : 'feminino', parceiro(v)?.p.id); }
      for (const f of filhos(v)) if (idadePessoa(v, f) >= 20) v.vinculos[f.id].convivio = v.vinculos[f.id].convivio.filter(c => c !== 'casa');
      v.trabalho.atual = undefined; v.trabalho.desempregadoDesde = undefined; v.trabalho.aposentadoria = { t: v.t, beneficio: 2800 };
      if (!v.trabalho.licencas.includes('cnh')) v.trabalho.licencas.push('cnh');
      v.financas.conta = Math.max(v.financas.conta, 220000); v.corpo.saude = Math.max(v.corpo.saude, 72);
      v.financas.bens.push({ id: `ve${v.seq++}`, tipo: 'veiculo', modeloId: 'motorhome', versaoId: 'ducato_motorhome', nome: 'motorhome', valor: 130000, precoPago: 130000, tCompra: v.t, estado: 52, anoFabricacao: anoDe(v.t) - 17, usado: true, dono: 'eu', cor: '#6f8f6a', corNome: 'verde', historia: [{ t: v.t, texto: 'Comprado usado, com 17 anos de estrada.' }] });
      v.trabalho.historico = []; trabalhou(v, 'motorista_onibus', 'Viação Ilha Verde', v.t - 12 * 34, v.t, 'aposentou-se');
      e.base = paisesVisitados70(v).length;
      contar(v, 'Aposentou-se numa terça. Na quarta, o motor do motorhome velho pegou de primeira.', 'trabalho'); break;
    }
  }
  if (e.alvo !== NAO_COUBE71) { v.desafio70 = e; arrumarPassado74(v, d.id); }
}

export interface Passo70 { anos: number; de: number }
/** Vive e monta. \`return\`: a vida pronta. */
export function* montagem70(id: string, memoria?: string[]): Generator<Passo70, Vida> {
  const d = desafio70(id) ?? DESAFIOS70[0];
  for (let k = 0; k < 24; k++) {
    let v = viver(criarVida({ nome: d.nome, sobrenome: d.sobrenome, genero: d.genero, municipioId: d.municipioId, classe: d.classe, ano: ANO_DO_DESAFIO70 - d.idade, semente: d.semente + k * 97, ...(memoria?.length ? { memoria } : {}) }));
    v.fatos[PILOTO74] = v.t;
    while (idade(v) < d.idade && !v.morte) { ganchosEmOrdemFixa71(true); try { v = viver(avancarAno(v).vida); } finally { ganchosEmOrdemFixa71(false); } yield { anos: idade(v), de: d.idade }; }
    if (!serve(v, d)) continue;
    v = structuredClone(v); montar(v, d);
    // VIDA 71: a situação não coube nesta vida (faltou o avô, a cidade não recebe): tenta a próxima.
    if (!v.desafio70) continue;
    return v;
  }
  throw new Error(`desafio70: nenhuma semente serviu para ${d.id}.`);
}
export function montarDesafio70(id: string): Vida { const g = montagem70(id); for (;;) { const x = g.next(); if (x.done) return x.value; } }
