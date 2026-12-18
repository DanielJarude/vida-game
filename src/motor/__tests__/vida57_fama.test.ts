/**
 * VIDA 57 · fase 10: a fama e os patrocínios. Uma leitura só do nome (quatro camadas, com o que falta em número); o
 * patrocínio como contrato (a marca só na época e no país em que existe, a entrega, o aviso, a multa, a renovação só
 * para quem entregou, a cláusula de imagem, o bônus); a renda de imagem como a soma dos contratos, contada uma vez.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { anoDe } from '../tempo';
import type { CarreiraEsportiva, Vida } from '../tipos';
import { rendaPropriaMensal } from '../sistemas/dinheiro';
import { potencialDeImagem, rendaDeImagem } from '../sistemas/notoriedade';
import { registrarConquista } from '../sistemas/palmares';
import { MARCAS57, categoriaFechada57, marcaExiste57, marcasDaCategoria57 } from '../dados57/marcas57';
import { PEDE_CAMADA57, faltaDoNomeEmPalavras57, nome57, nomeEmPalavras57 } from '../v57/fama/nome57';
import { CASOS_DA_FAMA57, ativos57, casoAberto57, custoDoCaso57, dispContratos57, faltaEntregar57, fazerContratos57, multaDeRomper57, rendaDosContratos57, viradaDosContratos57, type OpContratos57 } from '../v57/fama/contratos57';

const BASE = adulto(26, { semente: 61, genero: 'masculino', municipioId: 'sao-paulo-sp' });
/** Um jogador de futebol da elite com o reconhecimento pedido, no ano pedido. */
function famoso(id: string, valor: number, ano = 2024, o: { idade?: number; origem?: 'esporte' | 'arte' } = {}): Vida {
  return transacao(BASE, x => {
    x.id = id;
    x.t = ano * 12 + 3; x.eu.tNasc = x.t - (o.idade ?? 26) * 12;
    x.financas.conta = 5000000; x.financas.negativado = false;
    const origem = o.origem ?? 'esporte';
    x.notoriedade = { valor, pico: valor, fonte: origem, t: x.t, origens: { [origem]: valor } };
    if (origem === 'esporte') {
      x.caminhos.esporte = { modalidade: 'futebol', fase: 'profissional', clube: 'São Paulo', nivel: 4, tInicio: x.t - 72, tFase: x.t - 60, lesoes: 0, municipioId: 'sao-paulo-sp', reputacao: 80, espaco: 'titular', contratoAte: x.t + 36, temporadas: [{ ano: ano - 1, clube: 'São Paulo', nivel: 4, nota: 6.9, partidas: 30, titular: 30, gols: 8, assistencias: 4 }] } as unknown as CarreiraEsportiva;
      x.trabalho.atual = { ocupacaoId: 'jogador_futebol', empregador: 'o São Paulo', contrato: 'clt', salario: 90000, tInicio: x.t - 60, desempenho: 70, municipioId: 'sao-paulo-sp', carga: 'integral' } as Vida['trabalho']['atual'];
    }
    x.contratos57 = undefined;
  }).vida;
}
const C = (o: Record<string, unknown>) => ({ o: 'contratos57', ...o }) as OpContratos57;
const faz = (v: Vida, o: OpContratos57) => { let texto = ''; const r = transacao(v, x => { const d = dispContratos57(x, o); expect(d.grau, JSON.stringify(o) + ' ' + (d.motivo ?? '')).toBe('permitido'); texto = fazerContratos57(x, o); }); return { v: r.vida, texto }; };
const virar = (v: Vida, meses = 12) => transacao(v, x => { x.t += meses; viradaDosContratos57(x); }).vida;
/** A vida já com o estado dos contratos criado (sem migração: reconhecimento baixo no começo) e ofertas do ano. */
function comOfertas(id: string, valor = 72, ano = 2024): Vida {
  let v = transacao(famoso(id, valor, ano), x => { x.contratos57 = { contratos: [], ofertas: [], ano: ano - 1, avisos: [] }; viradaDosContratos57(x); }).vida;
  for (let k = 0; k < 4 && !v.contratos57!.ofertas.length; k++) v = virar(v);
  expect(v.contratos57!.ofertas.length).toBeGreaterThanOrEqual(1);
  return v;
}
function comContrato(id: string, valor = 72, ano = 2024): Vida { const v = comOfertas(id, valor, ano); return faz(v, C({ acao: 'assinar', id: v.contratos57!.ofertas[0].id })).v; }

describe('VIDA 57 · uma leitura só do nome', () => {
  it('quatro camadas, pelo reconhecimento e pelo alcance, com o que falta em número', () => {
    expect(nome57(famoso('f57:n0', 4)).camada).toBe('ninguem');
    const bairro = nome57(famoso('f57:n1', 15));
    expect(bairro).toMatchObject({ camada: 'bairro', indice: 1, valor: 15, origem: 'esporte', por: 'pelo futebol' });
    expect(bairro.proxima).toMatchObject({ camada: 'cidade' });
    expect(faltaDoNomeEmPalavras57(bairro.proxima!.faltas[0])).toBe(`Reconhecimento: 15 de ${PEDE_CAMADA57.cidade}`);
    expect(nome57(famoso('f57:n2', 40)).camada).toBe('cidade');
    const pais = nome57(famoso('f57:n3', 80));
    expect(pais.camada).toBe('pais');
    // Com 80 de reconhecimento, o que falta para o mundo não é número de fama: é o feito.
    expect(pais.proxima!.faltas.map(faltaDoNomeEmPalavras57)).toEqual(['Um feito de alcance mundial: 0 de 1']);
    const mundo = transacao(famoso('f57:n4', 80), x => { registrarConquista(x, { tipo: 'selecao', modalidade: 'futebol', ano: 2022, competicao: 'a Copa do Mundo', competicaoId: 'sel:mundial', papel: 'protagonista', texto: 'Campeão da Copa do Mundo' }); }).vida;
    expect(nome57(mundo)).toMatchObject({ camada: 'mundo', indice: 4 });
    expect(nome57(mundo).proxima).toBeUndefined();
    expect(nomeEmPalavras57(mundo)).toBe('Conhecido no mundo pelo futebol');
    expect(nomeEmPalavras57(famoso('f57:n5', 2))).toBe('Ninguém conhece fora de quem convive');
  });
});

describe('VIDA 57 · as marcas, na época e no país em que existem', () => {
  it('o catálogo tem ids únicos e marca para toda categoria no Brasil de hoje', () => {
    expect(new Set(MARCAS57.map(m => m.id)).size).toBe(MARCAS57.length);
    for (const cat of ['material', 'banco', 'bebida', 'cerveja', 'carro', 'moda', 'tecnologia', 'aposta'] as const) expect(marcasDaCategoria57(cat, 2024, 'BR', 30).length, cat).toBeGreaterThanOrEqual(3);
  });
  it('a marca não aparece antes de existir nem onde não chegou', () => {
    const m = (id: string) => MARCAS57.find(x => x.id === id)!;
    expect(marcaExiste57(m('nike'), 1970, 'US')).toBe(false);
    expect(marcaExiste57(m('nike'), 1975, 'US')).toBe(true);
    expect(marcaExiste57(m('nike'), 1975, 'BR')).toBe(false);
    expect(marcaExiste57(m('nubank'), 2012, 'BR')).toBe(false);
    expect(marcaExiste57(m('penalty'), 1990, 'AR')).toBe(false);
    expect(marcasDaCategoria57('material', 1950, 'BR', 30).map(x => x.id).sort()).toEqual(['adidas', 'puma', 'rainha', 'umbro']);
  });
  it('o cigarro sai em 2001 no Brasil, a aposta entra em 2019, a cerveja sai do esporte francês em 1991, e menor não assina', () => {
    expect(marcasDaCategoria57('cigarro', 1985, 'BR', 30).map(x => x.id)).toContain('hollywood');
    expect(categoriaFechada57('cigarro', 2001, 'BR', 30)).toMatch(/lei de 2000/);
    expect(categoriaFechada57('cigarro', 2003, 'IT', 30)).toBeUndefined();
    expect(categoriaFechada57('cigarro', 2005, 'IT', 30)).toBeTruthy();
    expect(categoriaFechada57('aposta', 2018, 'BR', 30)).toMatch(/lei de 2018/);
    expect(marcasDaCategoria57('aposta', 2019, 'BR', 30).length).toBeGreaterThanOrEqual(3);
    expect(categoriaFechada57('aposta', 2010, 'GB', 30)).toBeUndefined();
    expect(categoriaFechada57('cerveja', 1995, 'FR', 30)).toMatch(/França/);
    expect(categoriaFechada57('cerveja', 2024, 'BR', 17)).toMatch(/Menor de idade/);
    expect(marcasDaCategoria57('aposta', 2024, 'BR', 17)).toEqual([]);
  });
});

describe('VIDA 57 · o patrocínio é contrato', () => {
  it('a oferta diz a marca, o valor, o prazo e o que pede; assinar cria o contrato e a renda', () => {
    const v = comOfertas('f57:of');
    const of = v.contratos57!.ofertas[0];
    expect(MARCAS57.some(m => m.id === of.marca && marcaExiste57(m, anoDe(v.t), 'BR'))).toBe(true);
    expect(of.valorAno).toBeGreaterThan(1000);
    expect([12, 24, 36]).toContain(of.meses);
    expect(of.pede.publicacoes + of.pede.aparicoes).toBeGreaterThanOrEqual(2);
    expect(rendaDeImagem(v)).toBe(0);
    const r = faz(v, C({ acao: 'assinar', id: of.id }));
    expect(r.texto).toMatch(/^Assinou com a .* por ano, por (um ano|\d anos)\.$/);
    const c = ativos57(r.v)[0];
    expect(c).toMatchObject({ marca: of.marca, cat: of.cat, valorAno: of.valorAno, meses: of.meses, avisos: 0 });
    expect(rendaDosContratos57(r.v)).toBe(Math.round(of.valorAno / 12 / 10) * 10);
    expect(r.v.contratos57!.ofertas.some(o => o.id === of.id)).toBe(false);
  });
  it('a renda de imagem é a soma dos contratos e entra no dinheiro uma vez só', () => {
    const v = comContrato('f57:renda');
    expect(potencialDeImagem(v)).toBeGreaterThan(0);
    expect(rendaDeImagem(v)).toBe(rendaDosContratos57(v));
    // Sem contrato não há renda de imagem, por mais nome que se tenha; e a renda própria muda exatamente no valor
    // dos contratos (uma vez só).
    const sem = transacao(v, x => { x.contratos57!.contratos = []; }).vida;
    expect(rendaDeImagem(sem)).toBe(0);
    expect(rendaPropriaMensal(v) - rendaPropriaMensal(sem)).toBe(rendaDosContratos57(v));
  });
  it('a vida que já recebia imagem ganha contratos equivalentes na primeira virada', () => {
    const v = famoso('f57:migra', 78);
    const antes = rendaDeImagem(v);
    expect(antes).toBeGreaterThan(0);
    expect(v.contratos57).toBeUndefined();
    const d = transacao(v, x => { viradaDosContratos57(x); }).vida;
    expect(ativos57(d).length).toBeGreaterThanOrEqual(1);
    expect(ativos57(d).every(c => c.migrado)).toBe(true);
    expect(Math.abs(rendaDeImagem(d) - antes)).toBeLessThanOrEqual(antes * 0.02 + 50);
    expect(new Set(ativos57(d).map(c => c.cat)).size).toBe(ativos57(d).length);
  });
  it('exclusividade: não se assina com duas marcas da mesma categoria', () => {
    const v = comContrato('f57:excl');
    const c = ativos57(v)[0];
    const outra = marcasDaCategoria57(c.cat, anoDe(v.t), 'BR', 26).find(m => m.id !== c.marca)!;
    const com = transacao(v, x => { x.contratos57!.ofertas.push({ id: 'ofX', marca: outra.id, cat: c.cat, valorAno: 50000, meses: 12, pede: { publicacoes: 2, aparicoes: 1 }, bonus: 5000, ate: x.t + 6 }); }).vida;
    expect(dispContratos57(com, C({ acao: 'assinar', id: 'ofX' })).motivo).toMatch(/^Exclusividade: você já tem contrato de /);
  });
  it('entrega, aviso, multa: quem não entrega leva aviso no primeiro ano e perde o contrato no segundo', () => {
    let v = transacao(comContrato('f57:entrega'), x => { x.contratos57!.contratos[0].meses = 36; x.contratos57!.ofertas = []; }).vida;
    const c0 = ativos57(v)[0];
    expect(faltaEntregar57(c0)).toEqual(c0.pede);
    v = virar(v);
    expect(ativos57(v)[0].avisos).toBe(1);
    expect(v.contratos57!.avisos.some(a => /^Aviso da .*: faltou entregar/.test(a))).toBe(true);
    const conta = v.financas.conta;
    v = virar(v);
    expect(ativos57(v).some(c => c.id === c0.id)).toBe(false);
    const multa = Math.round(c0.valorAno * 0.25 / 100) * 100;
    expect(v.contratos57!.avisos.some(a => a.includes('rompeu o contrato: pelo segundo ano faltou entregar'))).toBe(true);
    expect(conta - v.financas.conta).toBeGreaterThanOrEqual(multa);
  });
  it('quem entrega fica sem aviso, e a renovação só vem para quem entregou', () => {
    const entrega = (v: Vida): Vida => { let x = v; for (const c of ativos57(x)) { for (let k = c.feito.publicacoes; k < c.pede.publicacoes; k++) x = faz(x, C({ acao: 'publicar', id: c.id })).v; for (let k = c.feito.aparicoes; k < c.pede.aparicoes; k++) x = faz(x, C({ acao: 'aparecer', id: c.id })).v; } return x; };
    let bom = transacao(comContrato('f57:renova'), x => { x.contratos57!.contratos[0].meses = 12; x.contratos57!.ofertas = []; }).vida;
    const c0 = ativos57(bom)[0];
    bom = entrega(bom);
    expect(faltaEntregar57(ativos57(bom)[0])).toEqual({ publicacoes: 0, aparicoes: 0 });
    bom = virar(bom);
    const rn = bom.contratos57!.ofertas.find(o => o.renovacao);
    expect(rn, bom.contratos57!.avisos.join(' | ')).toMatchObject({ marca: c0.marca, cat: c0.cat, valorAno: Math.round(c0.valorAno * 1.1 / 100) * 100 });
    // O mesmo contrato, sem entregar: o prazo acaba e a marca não oferece renovar.
    let ruim = transacao(comContrato('f57:renova'), x => { x.contratos57!.contratos[0].meses = 12; x.contratos57!.ofertas = []; }).vida;
    ruim = virar(ruim);
    expect(ruim.contratos57!.ofertas.some(o => o.renovacao)).toBe(false);
    expect(ruim.contratos57!.avisos.some(a => /não ofereceu renovação: houve aviso por falta de entrega/.test(a))).toBe(true);
  });
  it('a cláusula de imagem: a condenação rompe com multa e vira manchete no ano', () => {
    let v = transacao(comContrato('f57:crime'), x => { x.contratos57!.contratos[0].meses = 36; }).vida;
    const c0 = ativos57(v)[0];
    v = transacao(v, x => { x.t += 12; const j = (x.justica ??= { antecedentes: [] } as never) as { antecedentes: unknown[] }; (j.antecedentes ??= []).push({ t: x.t - 2, categoria: 'patrimonial', desfecho: 'alternativa' }); viradaDosContratos57(x); }).vida;
    expect(ativos57(v)).toEqual([]);
    expect(v.contratos57!.manchete).toEqual({ ano: anoDe(v.t), texto: 'Marcas abandonam o nome depois da condenação' });
    expect(v.biografia.some(b => /rompeu o contrato pela cláusula de imagem \(a condenação\)/.test(b.texto))).toBe(true);
    expect(v.contratos57!.avisos[0]).toContain(`Multas: `);
    expect(rendaDeImagem(v)).toBe(0);
    void c0;
    // No ano seguinte, a manchete saiu da banca.
    expect(virar(v).contratos57!.manchete).toBeUndefined();
  });
  it('o bônus por título cai uma vez, no ano do feito', () => {
    let v = transacao(comContrato('f57:bonus'), x => { x.contratos57!.contratos[0].meses = 36; x.contratos57!.contratos[0].feito = { ...x.contratos57!.contratos[0].pede }; }).vida;
    const bonus = ativos57(v)[0].bonus;
    const conta = v.financas.conta;
    v = transacao(v, x => { x.t += 12; registrarConquista(x, { tipo: 'titulo', modalidade: 'futebol', ano: anoDe(x.t), competicao: 'Série A', clube: 'São Paulo', papel: 'protagonista', texto: 'Campeão da Série A' }); viradaDosContratos57(x); }).vida;
    expect(v.financas.conta - conta).toBe(bonus);
    expect(v.contratos57!.avisos.some(a => a.startsWith('Bônus de contrato pelo feito do ano (Campeão da Série A)'))).toBe(true);
  });
  it('romper custa 30% do que o contrato ainda pagaria, dito antes', () => {
    const v = comContrato('f57:romper');
    const c = ativos57(v)[0];
    const multa = multaDeRomper57(v, c);
    expect(multa).toBe(Math.round(c.valorAno / 12 * c.meses * 0.3 / 100) * 100);
    const r = faz(v, C({ acao: 'romper', id: c.id }));
    expect(v.financas.conta - r.v.financas.conta).toBe(multa);
    expect(ativos57(r.v)).toEqual([]);
  });
  it('antes de 2010 o contrato não pede publicação na rede: só aparições', () => {
    const v = comOfertas('f57:1990', 72, 1990);
    for (const o of v.contratos57!.ofertas) { expect(o.pede.publicacoes).toBe(0); expect(o.pede.aparicoes).toBeGreaterThanOrEqual(2); expect(o.cat).not.toBe('aposta'); }
    const c = faz(v, C({ acao: 'assinar', id: v.contratos57!.ofertas[0].id })).v;
    expect(dispContratos57(c, C({ acao: 'publicar', id: ativos57(c)[0].id })).motivo).toMatch(/Ainda não há rede social/);
  });
});

describe('VIDA 57 · a fama ativa e a fama que cobra', () => {
  it('a entrevista sobe o nome 2, conta como aparição e é uma por ano', () => {
    const v = comContrato('f57:entrevista');
    const antes = v.notoriedade!.valor, ap = ativos57(v)[0].feito.aparicoes;
    const r = faz(v, C({ acao: 'entrevista' }));
    expect(r.v.notoriedade!.valor).toBeGreaterThanOrEqual(Math.min(100, antes + 2) - 0.001);
    expect(ativos57(r.v)[0].feito.aparicoes).toBe(Math.min(ativos57(v)[0].pede.aparicoes, ap + 1));
    expect(dispContratos57(r.v, C({ acao: 'entrevista' })).motivo).toMatch(/já foi dada/);
    expect(dispContratos57(famoso('f57:anon', 12), C({ acao: 'entrevista' })).motivo).toMatch(/reconhecimento: 12 de 28/);
  });
  it('os cinco casos da fama dizem o efeito de cada saída, e o custo dito é o cobrado', () => {
    expect(CASOS_DA_FAMA57.map(c => c.id)).toEqual(['foto', 'fotografo', 'familia', 'golpe', 'parente']);
    for (const m of CASOS_DA_FAMA57) for (const s of m.saidas) {
      expect(s.e.length, `${m.id}:${s.id}`).toBeGreaterThan(12);
      const v = transacao(comContrato(`f57:caso`), x => { x.contratos57!.caso = { id: m.id, t: x.t }; }).vida;
      expect(casoAberto57(v)!.id).toBe(m.id);
      const custo = custoDoCaso57(v, m.id, s.id);
      const r = faz(v, C({ acao: 'caso', saida: s.id }));
      expect(v.financas.conta - r.v.financas.conta, `${m.id}:${s.id}`).toBe(custo);
      expect(casoAberto57(r.v)).toBeUndefined();
      if (/Custa o que a tela diz/.test(s.e)) expect(custo).toBeGreaterThan(0); else expect(custo).toBe(0);
    }
  });
  it('o caso só chega a quem é conhecido no país, e no máximo um a cada três anos', () => {
    let v = comContrato('f57:ritmo', 80);
    let casos = 0, ultimo = -999;
    for (let k = 0; k < 12; k++) {
      v = virar(v);
      if (v.contratos57!.caso) { casos++; expect(v.t - ultimo).toBeGreaterThanOrEqual(36); ultimo = v.t; v = faz(v, C({ acao: 'caso', saida: casoAberto57(v)!.saidas[0].id })).v; }
    }
    expect(casos).toBeGreaterThanOrEqual(1);
    let local = transacao(famoso('f57:local', 40), x => { x.contratos57 = { contratos: [], ofertas: [], ano: 2023, avisos: [] }; }).vida;
    for (let k = 0; k < 8; k++) { local = virar(local); expect(local.contratos57!.caso).toBeUndefined(); }
  });
});
