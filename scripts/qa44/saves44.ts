/** VIDA 44 · saves de QA visual da vida pessoal. Uso: esbuild ... && node x.cjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import { writeFileSync, mkdirSync } from 'fs';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto, comFilho, comNeto, comParceiro, comParente } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng } from '../../src/motor/rng';
import { transacao } from '../../src/motor/nucleo';
import { cria44De, escolhasDoMarco44 } from '../../src/motor/v44/criacao/criacao44';
import { comLaco44, gestosDaData44, laco44De, respostasDaVontade44, VONTADES44 } from '../../src/motor/v44/laco/laco44';
import { anoTemporada42 } from '../../src/motor/v42/comum42';
import { fac44De } from '../../src/motor/v44/travessia/faculdade44';
import { escolhasTrav44, montarAno44 } from '../../src/motor/v44/travessia/travessia44';
import { velhice44De } from '../../src/motor/v44/travessia/velhice44';
import { ofi48De, respostas48 } from '../../src/motor/v44/oficio/oficio48';
import { contratar } from '../../src/motor/sistemas/trabalho';
import { ocupacao } from '../../src/motor/dados/ocupacoes';
import { rngDe } from '../../src/motor/rng';
import type { Vida } from '../../src/motor/tipos';

const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
const tenta = (v: Vida, a: Acao) => (podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v);
const limpar = (v: Vida) => { v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined; return v; };
const gravar = (n: string, v: Vida, extra: Record<string, unknown> = {}) => { writeFileSync(`${pasta}/${n}.json`, JSON.stringify(limpar(v))); writeFileSync(`${pasta}/${n}.info.json`, JSON.stringify(extra)); };

/** Uma família com filhos nas idades pedidas; vive `anos` decidindo metade dos momentos, e deixa o ano de agora com um decidido. */
function familia(ano: number, s: number, idades: number[], anos: number): { v: Vida; ids: string[] } {
  const ids: string[] = [];
  let v = transacao(noAno(adulto(38, { semente: s, municipioId: 'campinas-sp' }), ano - anos), x => {
    x.financas.conta += 80000;
    comParceiro(x, { estagio: 'casamento', anos: 12 });
    idades.forEach((i, k) => ids.push(comFilho(x, Math.max(0, i - anos), { genero: k % 2 ? 'masculino' : 'feminino' }).p.id));
  }).vida;
  const r = criarRng(`qa44_${s}`);
  for (let k = 0; k <= anos; k++) {
    for (const id of ids) {
      const p = v.pessoas[id];
      const c = p ? cria44De(v, p) : undefined;
      if (!c || c.quem) continue;
      for (const m of c.marcos.slice(0, k === anos ? 1 : 2)) if (k === anos || r.chance(0.5)) v = tenta(v, P({ o: 'criacao44', acao: 'marco', pessoa: id, id: m.id, escolha: r.pick(escolhasDoMarco44(v, p, m)).id }));
    }
    if (k < anos) { v = viver(v, 1); v.momento = null; }
  }
  return { v, ids };
}

/** VIDA 45: uma vida com laços (par, mãe, irmã, filho adulto); vive `anos` respondendo metade, e deixa uma vontade aberta no par. */
function lacos(ano: number, s: number, idadeEu: number, estagio: 'namoro' | 'casamento', anosPar: number, filhoAdulto: number | undefined, anos: number, vontade: string): { v: Vida; nomes: string[] } {
  let par = '';
  let v = transacao(noAno(adulto(idadeEu - anos, { semente: s, municipioId: 'campinas-sp' }), ano - anos), x => {
    delete x.vp44;
    x.financas.conta += 120000;
    par = comParceiro(x, { estagio, anos: anosPar - anos, idade: idadeEu - anos - 1, genero: 'feminino' }).p.id;
    comParente(x, 'irmao', idadeEu - anos - 3, 'feminino', 65);
    if (filhoAdulto) comFilho(x, filhoAdulto - anos, { genero: 'masculino' });
  }).vida;
  const r = criarRng(`qa45_${s}`);
  for (let k = 0; k < anos; k++) {
    for (const { p } of comLaco44(v)) {
      const l = laco44De(v, p);
      if (!l) continue;
      if (l.vontade && r.chance(0.6)) v = tenta(v, P({ o: 'laco44', acao: 'vontade', pessoa: p.id, resposta: r.pick(respostasDaVontade44(v, p, l.vontade)).id }));
      for (const d of [...(laco44De(v, v.pessoas[p.id])?.datas ?? [])]) if (r.chance(0.5)) v = tenta(v, P({ o: 'laco44', acao: 'data', pessoa: p.id, id: d.id, gesto: r.pick(gestosDaData44(v, p, d)).id }));
    }
    v = viver(v, 1); v.momento = null;
  }
  for (const { p } of comLaco44(v)) laco44De(v, p);
  const l = v.vp44!.laco![par];
  l.vontade = { id: `${par}_${vontade}_${anoTemporada42(v)}`, tipo: vontade, ano: anoTemporada42(v), titulo: VONTADES44.find(m => m.tipo === vontade)!.titulo(v.pessoas[par]) };
  return { v, nomes: comLaco44(v).map(x => x.p.nome) };
}

/** VIDA 46: um calouro que entra numa graduação em `ano - anos` e vive `anos` decidindo os momentos (deixa os de agora abertos). */
function faculdade(ano: number, s: number, anos: number, meses: number, rede: 'publica' | 'privada'): Vida {
  let v = transacao(noAno(adulto(18, { semente: s, municipioId: 'campinas-sp' }), ano - anos), x => {
    delete x.vp44;
    x.financas.conta += 60000;
    x.educacao.matricula = { cursoId: 'administracao', instituicao: 'uma universidade', rede, modalidade: 'presencial', tInicio: x.t, mesesRestantes: meses, mensalidade: 0, desempenho: 62, trancado: false, municipioId: x.moradia.municipioId };
  }).vida;
  const r = criarRng(`qa46_${s}`);
  for (let k = 0; k < anos; k++) {
    const t = fac44De(v);
    if (t) for (const m of [...t.momentos]) v = tenta(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: r.pick(escolhasTrav44(v, t, m)).id }));
    v = viver(v, 1); v.momento = null;
  }
  fac44De(v);
  return v;
}

/** VIDA 47: uma pessoa que se aposenta em `ano - anos`, com cônjuge, filha e neta; vive `anos` decidindo os momentos. */
function velhice(ano: number, s: number, idadeEu: number, anos: number): Vida {
  let v = transacao(noAno(adulto(Math.min(40, idadeEu - anos), { semente: s, municipioId: 'campinas-sp' }), ano - anos), x => {
    x.eu.tNasc -= Math.max(0, idadeEu - anos - 40) * 12;
    delete x.vp44;
    x.financas.conta += 90000;
    x.trabalho.aposentadoria = { t: x.t, beneficio: 3200 };
    comParceiro(x, { idade: idadeEu - anos - 2, estagio: 'casamento', anos: 38 - anos });
    const f = comFilho(x, 36 - anos, { genero: 'feminino' }).p;
    comNeto(x, f, Math.max(0, 8 - anos));
  }).vida;
  const r = criarRng(`qa47_${s}`);
  for (let k = 0; k < anos; k++) {
    const t = velhice44De(v);
    if (t) for (const m of [...t.momentos]) v = tenta(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: r.pick(escolhasTrav44(v, t, m)).id }));
    v = viver(v, 1); v.momento = null;
  }
  velhice44De(v);
  return v;
}

/** VIDA 48: contratado em `ano - anos` numa ocupação comum; vive `anos` respondendo os casos (um de cada dois pela paz). */
function oficio(ano: number, s: number, ocId: string, anos: number): Vida {
  let v = transacao(noAno(adulto(27, { semente: s, municipioId: 'sao-paulo-sp' }), ano - anos), x => {
    delete x.vp44; x.trabalho.atual = undefined; x.financas.conta += 30000;
    contratar(x, rngDe(x.id, 'qa48', ocId), ocupacao(ocId));
  }).vida;
  const r = criarRng(`qa48_${s}`);
  for (let k = 0; k < anos; k++) {
    const o = ofi48De(v);
    if (o) for (const c of [...o.casos]) v = tenta(v, P({ o: 'ofi48', acao: 'caso', id: c.id, resposta: r.pick(respostas48(v, o, c)).id }));
    v = viver(v, 1); v.momento = null;
  }
  ofi48De(v);
  return v;
}

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  { const { v, ids } = familia(2016, 4461, [2, 9, 15], 3); gravar('criacao', v, { nomes: ids.map(i => v.pessoas[i].nome) }); }
  { const { v, ids } = familia(1981, 4462, [4, 13], 2); gravar('criacao1981', v, { nomes: ids.map(i => v.pessoas[i].nome) }); }
  { const { v, ids } = familia(2010, 4463, [18], 6); gravar('quemvirou', v, { nomes: ids.map(i => v.pessoas[i].nome) }); }
  { const { v, nomes } = lacos(2015, 4561, 52, 'casamento', 25, 24, 2, 'tempo'); gravar('laco', v, { nomes }); }
  { const { v, nomes } = lacos(1985, 4562, 30, 'namoro', 4, undefined, 2, 'casar'); gravar('laco1985', v, { nomes }); }
  gravar('faculdade', faculdade(2014, 4661, 2, 48, 'publica'));
  gravar('faculdade1978', faculdade(1978, 4662, 0, 48, 'publica'));
  gravar('formatura', faculdade(2010, 4663, 4, 48, 'privada'));
  gravar('velhice', velhice(2016, 4761, 66, 3));
  gravar('velhice1985', velhice(1985, 4762, 61, 0));
  { const v = velhice(2018, 4764, 86, 0); const t = velhice44De(v)!; t.ano0 -= 7; t.livro.push({ ano: t.ano0 + 2, n: 3, linhas: [{ titulo: 'O testamento', resultado: 'Fazer o testamento agora. Tudo escrito, sem briga depois.' }] }); montarAno44(v, t, 8, ['saida']); gravar('aceitacao', v); }
  gravar('oficio', oficio(2015, 4861, 'caixa', 3));
  gravar('oficio1985', oficio(1985, 4862, 'ajudante_obras', 2));
  gravar('oficio-estrada', oficio(2019, 4863, 'motoboy', 0));
  console.log('ok');
}
main().catch(e => { console.error(e); process.exit(1); });
