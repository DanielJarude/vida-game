// @vitest-environment jsdom
import { beforeAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { App, precarregar } from '../App';
import { criarRng } from '../../motor/rng';
import { criarVida } from '../../motor/criacao';
import { avancarAno } from '../../motor/ano';
import { salvar } from '../../motor/save';
import { contratar } from '../../motor/sistemas/trabalho';
import { ocupacao } from '../../motor/dados/ocupacoes';
import { balanco } from '../../motor/sistemas/dinheiro';
import { adotarPet } from '../../motor/sistemas/pets';
import { aplicar } from '../../motor/sistemas/investimentos';
import type { Vida } from '../../motor/tipos';
import { dinheiroCheio, leituraDoMes } from '../leituraMaterial';
import { MAX_PRIMARIAS_MATERIAL } from '../../motor/sistemas/relevancia';
import { Lugar } from '../jogo/material/Lugares';
import { catalogoDeVeiculos, ofertaDeVeiculo } from '../../motor/sistemas/mercado';
import { modeloVeiculo, nomeDaVersao, versaoVeiculo } from '../../motor/dados/bens';
import { executar, type Acao } from '../../motor/acoes';

// O motor e as telas do jogo chegam sob demanda (pacotes à parte): os testes esperam a carga uma vez.
beforeAll(async () => { await precarregar(); });

function vidaSalva(idade: number, ajuste: (v: Vida) => void): Vida {
  let v = criarVida({ nome: 'Rita', sobrenome: 'Lopes', genero: 'feminino', municipioId: 'recife-pe', semente: 5 });
  for (let i = 0; i < idade; i++) { v = avancarAno(v).vida; v.momento = null; }
  ajuste(v);
  salvar(v);
  return v;
}

function adultaDeAluguel(v: Vida): void {
  for (const vin of Object.values(v.vinculos)) { vin.convivio = vin.convivio.filter(c => c !== 'casa'); if (vin.romance) vin.romance = undefined; }
  v.moradia = { tipo: 'aluguel', municipioId: v.moradia.municipioId, modeloId: 'apto_1q', aluguel: 1300, padrao: 3, tInicio: v.t, aceitaPet: true, bairro: 'no centro' };
  v.trabalho.atual = undefined;
  contratar(v, criarRng(2), ocupacao('assistente_adm'));
  v.financas.conta = 30000;
  v.financas.dividas = [];
  v.financas.negativado = false;
  v.caminhos.processo = undefined;
}

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = () => {};
  window.confirm = () => true;
  const r = criarRng(20260924);
  vi.spyOn(Math, 'random').mockImplementation(() => r.next());
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

// REWORK 3: Casa, Dinheiro e Compras são seções de Vida (a navegação estável de seis áreas).
function abrirCasa() { abrir('Dinheiro e lugares', 'Casa'); }
function abrirDinheiro() { abrir('Dinheiro e lugares', 'Dinheiro'); }
/** REWORK 9.5: o balanço, os bens e as aplicações moram em Dinheiro e lugares · Patrimônio (o inventário). */
function abrirPatrimonio() { abrir('Dinheiro e lugares', 'Patrimônio'); }
function abrir(area: string, secao?: string) {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Continuar/ }));
  fireEvent.click(screen.getAllByRole('button', { name: area })[0]);
  if (secao) fireEvent.click(screen.getByRole('tab', { name: secao }));
}

describe('Casa e dinheiro (Dinheiro e lugares · Casa: moradia; Dinheiro e lugares · Dinheiro: o mês, os bens, as aplicações)', () => {
  it('de relance: onde mora e de quem é (Casa); quanto entra, quanto sai e o que sobra (Dinheiro) — com os números do motor', () => {
    const v = vidaSalva(27, adultaDeAluguel);
    abrirCasa();
    expect(screen.getByText(/Mora de aluguel/)).toBeTruthy();
    expect(screen.getByText(/Alugado ·/)).toBeTruthy();
    // O desenho da casa tem descrição.
    expect(screen.getByRole('img', { name: /Desenho:/ })).toBeTruthy();
    cleanup();
    abrirDinheiro();
    const m = leituraDoMes(v);
    expect(screen.getByRole('group', { name: /Quanto entra e quanto sai/ })).toBeTruthy();
    expect(screen.getAllByText(new RegExp(m.sobra >= 0 ? 'Sobra' : 'Falta')).length).toBeGreaterThan(0);
    expect(screen.getByText(dinheiroCheio(Math.abs(m.sobra)))).toBeTruthy();
  });

  it('o balanço usa o patrimônio líquido do motor (tem − deve)', async () => {
    let esperado = 0;
    vidaSalva(30, v => {
      adultaDeAluguel(v);
      v.financas.bens.push({ id: 'car', tipo: 'veiculo', modeloId: 'carro_compacto', nome: 'carro compacto', valor: 40000, tCompra: v.t, estado: 70, anoFabricacao: 2045, usado: true, historia: [] });
      v.financas.dividas.push({ id: 'd', tipo: 'financiamento_veiculo', saldo: 15000, jurosMes: 0.015, parcela: 500, bemId: 'car', descricao: 'Financiamento: carro compacto', tInicio: v.t, prazo: 36 });
      esperado = balanco(v).liquido;
    });
    abrirPatrimonio();
    // VIDA 63: no Patrimônio o líquido aparece uma vez só (em "O patrimônio, por partes"), e é o do motor (tem − deve).
    const linha = screen.getByText('Patrimônio líquido');
    expect(linha.parentElement!.textContent).toContain(dinheiroCheio(esperado));
    expect(screen.queryByText(/Descontado o que deve/)).toBeNull();
    // Financiamento aparece como obrigação presa ao bem, não como "dívida" vermelha genérica.
    expect(screen.getByText(/obrigação presa a um bem/)).toBeTruthy();
    // VIDA 53: o veículo mora na vitrine da garagem (carregada sob demanda), com o financiamento numa linha.
    expect((await screen.findAllByText(/já é seu/i, {}, { timeout: 15000 })).length).toBeGreaterThan(0);
  });

  it('um carro que precisa de oficina tem ação: consertar (e não só vender)', async () => {
    vidaSalva(30, v => {
      adultaDeAluguel(v);
      v.financas.bens.push({ id: 'car', tipo: 'veiculo', modeloId: 'carro_suv', nome: 'SUV compacto', valor: 60000, tCompra: v.t, estado: 30, anoFabricacao: 2040, usado: true, historia: [], problema: { id: 'p', texto: 'a suspensão batendo', custo: 3200, desde: v.t, gravidade: 2, adiado: 0 } });
    });
    abrirPatrimonio();
    expect((await screen.findAllByText(/Precisa de conserto/)).length).toBeGreaterThan(0);
    const consertar = screen.getAllByRole('button', { name: 'Consertar' })[0] as HTMLButtonElement;
    expect(consertar.disabled).toBe(false);
    expect(screen.getAllByRole('button', { name: 'Adiar' }).length).toBeGreaterThan(0);
  });

  it('a imobiliária mostra poucas ofertas primeiro, com motivo, e deixa ver o resto', () => {
    vidaSalva(27, adultaDeAluguel);
    abrirCasa();
    fireEvent.click(screen.getByRole('button', { name: /Procurar outro lugar/ }));
    const folha = screen.getByRole('dialog', { name: 'Imobiliária' });
    // As primeiras vêm com o motivo; o resto aparece logo abaixo, do mais barato ao mais caro (REWORK 3: nada escondido atrás de um botão).
    const primarias = within(folha).getAllByRole('button').filter(b => b.classList.contains('oferta') && b.querySelector('.oferta__motivo'));
    expect(primarias.length).toBeLessThanOrEqual(MAX_PRIMARIAS_MATERIAL.imoveis);
    expect(primarias.length).toBeGreaterThan(0);
    const antes = within(folha).getAllByRole('button').filter(b => b.classList.contains('oferta')).length;
    expect(antes).toBeGreaterThan(primarias.length);
    const ver = within(folha).queryByRole('button', { name: /Ver todas/ });
    if (ver) { fireEvent.click(ver); expect(within(folha).getAllByRole('button').filter(b => b.classList.contains('oferta')).length).toBeGreaterThan(antes); }
    // Abrir uma oferta mostra a condição e pede confirmação.
    fireEvent.click(primarias[0]);
    expect(within(folha).getByText(/Para entrar/)).toBeTruthy();
    expect(within(folha).getByRole('button', { name: /Alugar e mudar/ })).toBeTruthy();
  });

  it('comprar tem um percurso curto: financiar ou à vista, entrada, prazo, parcela e quanto pesa', () => {
    vidaSalva(32, v => { adultaDeAluguel(v); v.trabalho.atual!.salario = 9000; v.financas.conta = 150000; });
    abrirCasa();
    fireEvent.click(screen.getByRole('button', { name: /Procurar outro lugar/ }));
    const folha = screen.getByRole('dialog', { name: 'Imobiliária' });
    fireEvent.click(within(folha).getByRole('tab', { name: 'Comprar' }));
    const oferta = within(folha).getAllByRole('button').find(b => b.classList.contains('oferta'))!;
    fireEvent.click(oferta);
    expect(within(folha).getByRole('radiogroup', { name: 'Entrada' })).toBeTruthy();
    expect(within(folha).getByText('Pesa na renda')).toBeTruthy();
    expect(within(folha).getByRole('button', { name: /Financiar e comprar/ })).toBeTruthy();
  });

  it('as aplicações se explicam: quanto pôs, quanto vale, ganho ou perda em palavras, risco e liquidez', () => {
    vidaSalva(35, v => {
      adultaDeAluguel(v);
      v.financas.conta = 60000;
      const a = aplicar(v, 'acoes', 40000);
      a.valor = 31000; a.historico = [40000, 36000, 31000]; a.retornoAno = -0.14;
    });
    abrirPatrimonio();
    expect(screen.getByText('Ações de muitas empresas')).toBeTruthy();
    expect(screen.getByText('Perdeu')).toBeTruthy();
    expect(screen.getByText(/caiu 14/)).toBeTruthy();
    expect(screen.getAllByText(/risco alto/).length).toBeGreaterThan(0);
    expect(screen.getByText(/pelo preço do dia/)).toBeTruthy();
  });

  it('criança: o dinheiro dela e o da casa aparecem separados (em Dinheiro e lugares · Dinheiro)', () => {
    vidaSalva(11, () => {});
    abrirDinheiro();
    expect(screen.getByText('O que é seu')).toBeTruthy();
    expect(screen.queryByText(/A casa \(não é seu\)/)).toBeTruthy();
    expect(screen.queryByRole('group', { name: /Quanto entra e quanto sai/ })).toBeNull();
  });

  it('o bicho doente tem veterinário na ficha', () => {
    let petId = '';
    vidaSalva(30, v => {
      adultaDeAluguel(v);
      const pet = adotarPet(v, criarRng(1), { especie: 'cachorro', nome: 'Faísca', genero: 'masculino', idade: 9, porte: 'medio', jeito: 'calmo', historia: '' }, 'abrigo');
      pet.pet!.doenca = { nome: 'uma infecção urinária', desde: v.t, gravidade: 2, tratando: false, tratavel: true };
      petId = pet.id;
    });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar/ }));
    fireEvent.click(screen.getAllByRole('button', { name: 'Pessoas' })[0]);
    // VIDA 31: a área abre na página inicial; a seção abre pela aba (ou pelo Explorar).
    fireEvent.click(screen.getByRole('tab', { name: 'Meu círculo' }));
    fireEvent.click(screen.getAllByRole('button', { name: /Faísca/ })[0]);
    const ficha = screen.getByRole('dialog', { name: 'Faísca' });
    expect(within(ficha).getByText(/doente: uma infecção urinária/i)).toBeTruthy();
    expect(within(ficha).getByRole('button', { name: /^Tratar/ })).toBeTruthy();
    void petId;
  });
});

describe('Loja de veículos: marca e modelo, catálogo completo', () => {
  const titulos = (folha: HTMLElement) => within(folha).getAllByRole('button').filter(b => b.classList.contains('oferta')).map(b => b.querySelector('strong')!.textContent);

  it('o catálogo completo vem do mais barato ao mais caro, filtra por tipo e condição, e a compra guarda a versão', () => {
    const v = vidaSalva(30, x => { adultaDeAluguel(x); x.trabalho.licencas.push('cnh'); x.financas.conta = 900000; });
    const acoes: Acao[] = [];
    render(<Lugar vida={v} agir={a => { acoes.push(a); return true; }} qual="concessionaria" aoFechar={() => {}} trocar={() => {}} />);
    const folha = screen.getByRole('dialog', { name: 'Concessionária' });
    // A loja: "para você" primeiro; o catálogo completo a um toque.
    expect(within(folha).getByRole('tab', { name: /Para você, agora/ }).getAttribute('aria-selected')).toBe('true');
    // O catálogo completo DESTA loja (FIX pós-REWORK 3): carros, novos e usados — sem motos nem o filtro "Motos".
    const cat = catalogoDeVeiculos(v, 'concessionaria');
    expect(cat.every(o => modeloVeiculo(o.modeloId).categoria === 'carro')).toBe(true);
    fireEvent.click(within(folha).getByRole('tab', { name: `Catálogo completo (${cat.length})` }));
    const nome = (o: typeof cat[number]) => `${nomeDaVersao(versaoVeiculo(o.versaoId)!)} ${o.anoFabricacao}`;
    expect(titulos(folha)).toEqual(cat.slice(0, 20).map(nome));
    expect(within(folha).queryByRole('radio', { name: 'Motos' })).toBeNull();
    // Só usados.
    fireEvent.click(within(folha).getByRole('radio', { name: 'Usados' }));
    const usados = cat.filter(o => o.usado);
    expect(titulos(folha)).toEqual(usados.slice(0, 20).map(nome));
    // Mais caro primeiro.
    fireEvent.click(within(folha).getByRole('radio', { name: 'Novos e usados' }));
    // VIDA 36: a ordem é um seletor (Ordenar), com o mais caro primeiro.
    fireEvent.change(within(folha).getByLabelText(/Ordenar/), { target: { value: 'caro' } });
    expect(titulos(folha)[0]).toBe(nome(cat[cat.length - 1]));
    // Busca por marca e modelo.
    fireEvent.change(within(folha).getByPlaceholderText('Marca ou modelo'), { target: { value: 'hilux' } });
    expect(titulos(folha).length).toBeGreaterThan(0);
    expect(titulos(folha).every(t => t!.startsWith('Toyota Hilux'))).toBe(true);
    // Comprar: a ação leva a oferta, e o veículo sai com a versão.
    fireEvent.click(within(folha).getAllByRole('button').find(b => b.classList.contains('oferta'))!);
    fireEvent.click(within(folha).getByRole('button', { name: 'Comprar' }));
    const a = acoes.find(x => x.tipo === 'comprar_veiculo')!;
    const depois = executar(v, a).vida;
    const b = depois.financas.bens.find(x => x.tipo === 'veiculo');
    // VIDA 21: há duas Hilux (a de sempre e a GR-Sport): a compra guarda a versão da oferta clicada, seja qual for.
    const escolhida = ofertaDeVeiculo(v, (a as Extract<typeof a, { tipo: 'comprar_veiculo' }>).ofertaId!)!;
    expect(['toyota_hilux', 'hilux_grs']).toContain(escolhida.versaoId);
    expect(b?.tipo === 'veiculo' && b.versaoId).toBe(escolhida.versaoId);
    expect(b?.nome).toBe('Toyota Hilux');
  });
});
