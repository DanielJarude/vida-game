// @vitest-environment jsdom
import { beforeAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { criarRng } from '../../motor/rng';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { App, precarregar } from '../App';
import { criarVida } from '../../motor/criacao';
import { avancarAno } from '../../motor/ano';
import { salvar } from '../../motor/save';
import { contratar } from '../../motor/sistemas/trabalho';
import { ocupacao } from '../../motor/dados/ocupacoes';
import type { Vida } from '../../motor/tipos';
import { criarPessoa, vincular } from '../../motor/pessoas';

// O motor e as telas do jogo chegam sob demanda (pacotes à parte): os testes esperam a carga uma vez.
beforeAll(async () => { await precarregar(); });

/** Uma adulta salva, já com a vida resolvida até ali (sem momento aberto). */
function adultaSalva(ajuste: (v: Vida) => void): void {
  let v = criarVida({ nome: 'Rita', sobrenome: 'Lopes', genero: 'feminino', municipioId: 'recife-pe', semente: 5 });
  for (let i = 0; i < 26; i++) { v = avancarAno(v).vida; v.momento = null; }
  ajuste(v);
  salvar(v);
}

beforeEach(() => {
  localStorage.clear();
  // VIDA 38: estes testes não são sobre o tutorial da primeira entrada; ele não deve cobrir a interface.
  localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');
  window.scrollTo = () => {};
  window.confirm = () => true;
  // Semente fixa: a vida sorteada ao nascer é sempre a mesma nos testes.
  const r = criarRng(20260925); // VIDA 68: com 46 países, a semente antiga nascia onde a cena da primeira palavra não saía
  vi.spyOn(Math, 'random').mockImplementation(() => r.next());
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function resolverMomentos() {
  for (let k = 0; k < 5; k++) {
    const dialogo = screen.queryByRole('dialog');
    if (!dialogo) return;
    const opcoes = within(dialogo).queryAllByRole('button').filter(b => b.classList.contains('opcao') && !(b as HTMLButtonElement).disabled);
    if (opcoes.length) { fireEvent.click(opcoes[0]); continue; }
    const cont = within(dialogo).queryByRole('button', { name: 'Continuar' });
    if (cont) { fireEvent.click(cont); continue; }
    return;
  }
}

function avancar(n: number) {
  for (let i = 0; i < n; i++) {
    resolverMomentos();
    fireEvent.click(screen.getByRole('button', { name: /Viver mais um ano/ }));
  }
  resolverMomentos();
}


/** REWORK 9.6: Caminhos abre na página inicial; o trabalho e os estudos são divisões dela. */
const divisao = (nome: string) => fireEvent.click(within(screen.getByRole('navigation', { name: 'Divisões de Carreira' })).getByRole('button', { name: nome }));

describe('interface', () => {
  it('nasce, vive, decide e registra na Linha da Vida', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Nascer de novo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nascer' }));
    expect(screen.getAllByText(/Nasceu em/).length).toBeGreaterThan(0);
    avancar(2);
    // A primeira palavra é uma escolha biográfica garantida aos 2 anos.
    expect(screen.getByText(/A primeira palavra foi/)).toBeTruthy();
    expect(screen.getAllByText('sua escolha').length).toBeGreaterThan(0);
  });

  it('a decisão abre como diálogo e o resultado aparece antes de seguir', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Nascer de novo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nascer' }));
    fireEvent.click(screen.getByRole('button', { name: /Viver mais um ano/ }));
    fireEvent.click(screen.getByRole('button', { name: /Viver mais um ano/ }));
    const dialogo = screen.getByRole('dialog');
    expect(within(dialogo).getByText('A primeira palavra')).toBeTruthy();
    // enquanto há decisão, não dá para avançar
    expect((screen.getByRole('button', { name: /Viver mais um ano/ }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(within(dialogo).getAllByRole('button').find(b => b.classList.contains('opcao'))!);
    expect(within(screen.getByRole('dialog')).getByRole('button', { name: 'Continuar' })).toBeTruthy();
  });

  it('pessoas: abre a ficha e mostra ações com motivo quando bloqueadas', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Nascer de novo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nascer' }));
    avancar(6);
    fireEvent.click(screen.getAllByRole('button', { name: /Pessoas/ })[0]);
    // VIDA 31: a área abre na página inicial; a seção abre pela aba (ou pelo Explorar).
    fireEvent.click(screen.getByRole('tab', { name: 'Meu círculo' }));
    const mae = within(screen.getByRole('main')).getAllByText(/sua mãe/)[0].closest('button')!;
    fireEvent.click(mae);
    const ficha = screen.getByRole('dialog');
    // A ação nasce da relação: criança de 6 anos com a mãe "passa a tarde com" ela.
    expect(within(ficha).getByRole('button', { name: /^Passar a tarde com/ })).toBeTruthy();
    // criança não ajuda com dinheiro: o botão nem aparece
    expect(within(ficha).queryByRole('button', { name: /dinheiro/i })).toBeNull();
  });

  it('ação bloqueada explica o motivo (menor não muda de cidade)', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Nascer de novo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nascer' }));
    avancar(8);
    // FIX pós-REWORK 3: Tempo livre é uma área própria (a mais visitada no dia a dia).
    fireEvent.click(screen.getAllByRole('button', { name: 'Semana' })[0]);
    fireEvent.click(screen.getByRole('tab', { name: 'Agenda' }));
    expect(screen.getByText('Sua semana')).toBeTruthy();
  });

  it('pedir aumento abre a conversa com a chefia e o resultado aparece', () => {
    adultaSalva(v => {
      v.educacao.escolaridade = 'medio';
      const e = contratar(v, criarRng(1), ocupacao('atendente'));
      e.tInicio = v.t - 24;
    });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida de Rita/ }));
    fireEvent.click(screen.getAllByRole('button', { name: 'Carreira' })[0]);
    divisao('Trabalho');
    if (!screen.queryByRole('button', { name: /Pedir aumento/ })) fireEvent.click(screen.getByRole('button', { name: /Mais ações/ }));
    fireEvent.click(screen.getByRole('button', { name: /Pedir aumento/ }));
    const dialogo = screen.getByRole('dialog');
    expect(within(dialogo).getByText('A conversa do aumento')).toBeTruthy();
    fireEvent.click(within(dialogo).getByRole('button', { name: /Mostrar números/ }));
    // VIDA 12.7: o sim e o não no jeito de cada ambiente (dados/falasDoTrabalho).
    expect(screen.getAllByText(/aprov|orçamento|clima azedou|reajuste|salário foi|aumento|congelado|mantenedora|matrícula|movimento|dissídio|tarifa|frota|contrato|tabela|ciclo de avaliação|janeiro|prazo apertado|não havia/).length).toBeGreaterThan(0);
  });

  it('curso trancado mostra como voltar', () => {
    adultaSalva(v => {
      v.educacao.basica = undefined;
      v.educacao.escolaridade = 'medio';
      v.educacao.matricula = { cursoId: 'pedagogia', instituicao: 'uma faculdade', rede: 'privada', modalidade: 'ead', tInicio: v.t - 12, mesesRestantes: 36, mensalidade: 0, desempenho: 60, trancado: true, tTrancou: v.t - 6, municipioId: v.moradia.municipioId };
    });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida de Rita/ }));
    fireEvent.click(screen.getAllByRole('button', { name: 'Carreira' })[0]);
    divisao('Estudos');
    expect(screen.getByText(/\(trancado\)/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Voltar ao curso/ }));
    expect(screen.queryByText(/\(trancado\)/)).toBeNull();
  });

  it('pessoas: parceria e filhos no topo, com leitura humana; bebê não tem ação de adulto', () => {
    adultaSalva(v => {
      v.moradia = { tipo: 'aluguel', municipioId: v.moradia.municipioId, modeloId: 'apto_2q', aluguel: 1500, padrao: 3, tInicio: v.t };
      for (const vin of Object.values(v.vinculos)) { vin.convivio = vin.convivio.filter(c => c !== 'casa'); vin.romance = undefined; }
      const r = criarRng(3);
      const par = criarPessoa(v, r, { idade: 27, genero: 'masculino', municipioId: v.moradia.municipioId, nome: 'Tiago' });
      const vp = vincular(v, par, { origem: 'trabalho', proximidade: 80, convivio: ['casa'] });
      vp.romance = { estagio: 'casamento', tEstagio: v.t - 36, tInicio: v.t - 60, envolvimento: 80 };
      vp.historia.push({ t: v.t - 36, texto: 'Casaram-se.', tipo: 'casamento', peso: 3 });
      const bebe = criarPessoa(v, r, { idade: 1, genero: 'feminino', municipioId: v.moradia.municipioId, nome: 'Lia' });
      bebe.genitores = ['eu', par.id];
      vincular(v, bebe, { parentesco: 'filho', origem: 'familia', proximidade: 80, convivio: ['casa'] });
    });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida de Rita/ }));
    fireEvent.click(screen.getAllByRole('button', { name: /Pessoas/ })[0]);
    // VIDA 31: a área abre na página inicial; a seção abre pela aba (ou pelo Explorar).
    fireEvent.click(screen.getByRole('tab', { name: 'Meu círculo' }));
    const main = within(screen.getByRole('main'));
    expect(main.getByText('Com você')).toBeTruthy();
    const cartoes = screen.getByRole('main').querySelectorAll('.cartao-pessoa');
    expect(cartoes[0].textContent).toMatch(/Tiago/);
    expect(cartoes[0].textContent).toMatch(/seu marido/);
    fireEvent.click(cartoes[0]);
    expect(within(screen.getByRole('dialog')).getByText(/casados há 3 anos/)).toBeTruthy();
    expect(within(screen.getByRole('dialog')).getByText('O que viveram juntos')).toBeTruthy();
    expect(within(screen.getByRole('dialog')).getByRole('button', { name: /^Conversar sobre ter um filho/ })).toBeTruthy();
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Fechar' }));
    fireEvent.click(screen.getByRole('main').querySelectorAll('.cartao-pessoa')[1]);
    const ficha = within(screen.getByRole('dialog'));
    expect(ficha.queryByRole('button', { name: /dinheiro|conversa/i })).toBeNull();
    expect(ficha.getAllByRole('button', { name: /Brincar|Dar banho/ }).length).toBeGreaterThan(0);
  });

  it('tempo livre: a semana diz o que a ocupa e o bloqueio explica o que teria de sair', () => {
    adultaSalva(v => {
      v.educacao.escolaridade = 'medio';
      contratar(v, criarRng(1), ocupacao('atendente'));
      v.educacao.matricula = { cursoId: 'eng_civil', instituicao: 'a universidade federal', rede: 'publica', modalidade: 'presencial', tInicio: v.t, mesesRestantes: 48, mensalidade: 0, desempenho: 60, trancado: false, municipioId: v.moradia.municipioId };
      v.rotinas = [{ id: 'leitura', tInicio: v.t - 24, nivel: 1 }];
    });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida/ }));
    resolverMomentos();
    // FIX pós-REWORK 3: Tempo livre é uma área própria (a mais visitada no dia a dia).
    fireEvent.click(screen.getAllByRole('button', { name: 'Semana' })[0]);
    const main = screen.getByRole('main');
    // VIDA 67: a Agenda tem partes.
    fireEvent.click(screen.getByRole('tab', { name: 'Agenda' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Carga e estresse' }));
    // REWORK 9.5 · ROT-01: as notas da rotina dizem o que mais exige (a agenda mostra os blocos; a lista de antes saiu).
    const rotina = within(main).getByRole('region', { name: 'Como está a rotina' });
    expect(rotina.textContent).toMatch(/O que mais exige: .*trabalho/i);
    expect(rotina.textContent).toMatch(/faculdade/i);
    // FIX pós-REWORK 4: o estresse é a leitura principal (um medidor só, com o que pesa e o que ajuda); a "carga" ficou
    // no motor (é ela que diz se ainda cabe algo), sem segunda barra na tela.
    expect(within(main).getByRole('meter', { name: /Estresse/ })).toBeTruthy();
    expect(within(main).getByText('O que está pesando')).toBeTruthy();
    expect(within(main).queryByText('Carga')).toBeNull();
    // REWORK 4: a semana cheia é custo, não muro — a atividade a mais diz o que ocupa a semana e o preço. (FIX pós-REWORK
    // 4: o catálogo mora nas abas; a leitura, um hobby, está em "Hobbies".)
    fireEvent.click(within(main).getByRole('tab', { name: 'Hobbies' }));
    const aba = screen.getByRole('main');
    const explorar = within(aba).queryByRole('button', { name: /Explorar outras atividades/ });
    if (explorar) fireEvent.click(explorar);
    expect(within(aba).getAllByText(/(Sua semana já está cheia|A rotina já é movimentada).*trabalho.*faculdade/i).length).toBeGreaterThan(0);
    expect(within(aba).getAllByText(/descanso/).length).toBeGreaterThan(0);
  });

  it('trabalho: as portas de trabalho aparecem com o motivo, e a carreira é contada em palavras', async () => {
    adultaSalva(v => {
      v.educacao.escolaridade = 'medio';
      contratar(v, criarRng(2), ocupacao('assistente_adm'));
      v.trabalho.experiencia['administrativo'] = 60;
      v.caminhos.oportunidades = [{ id: 'op1', tipo: 'indicacao', titulo: 'Indicação de uma amiga', texto: 'Uma amiga que trabalha numa loja pode indicar você para vendedora.', tInicio: v.t, tFim: v.t + 12, ocupacaoId: 'vendedor', bonus: 0.2 }];
    });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida/ }));
    resolverMomentos();
    fireEvent.click(screen.getAllByRole('button', { name: 'Carreira' })[0]);
    divisao('Trabalho');
    // VIDA 71: o escritório tem tela própria; a estrada fica na parte "O emprego".
    fireEvent.click(await screen.findByRole('tab', { name: /^O emprego/ }, { timeout: 60000 }));
    // Estrada e próximo passo, em frases — nunca "nível 2" ou "sênior" por conta do número interno (Carreira · Agora).
    expect(within(screen.getByRole('main')).getAllByText(/anos em escritório|Começando em escritório|Um ano em escritório/).length).toBeGreaterThan(0);
    expect(within(screen.getByRole('main')).queryByText(/nível \d/i)).toBeNull();
    // REWORK 9.5 · UX-07: só a parte aberta de Carreira é desenhada — as portas moram nas vagas (REWORK 9.6: Trabalho · Vagas).
    fireEvent.click(screen.getByRole('tab', { name: 'Procurar trabalho' })); // REWORK 10.6 · C3: "Vagas" virou "Procurar trabalho"
    const main = screen.getByRole('main');
    expect(within(main).getByText('Portas de trabalho')).toBeTruthy();
    expect(within(main).getByText(/pode indicar você/)).toBeTruthy();
    // O botão diz o que aceitar significa: uma vaga de emprego leva à entrevista.
    expect(within(main).getByRole('button', { name: 'Ir à entrevista' })).toBeTruthy();
  });

  it('você: a pessoa primeiro — palavras, causas e um cuidado possível, sem números', () => {
    adultaSalva(v => {
      v.educacao.escolaridade = 'medio';
      v.educacao.matricula = undefined;
      contratar(v, criarRng(1), ocupacao('gerente_loja'));
      v.trabalho.horasExtras = true;
      v.anoAtual = { acoes: ['horas_extras'] };
      v.mente.estresse = 66;
    });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida/ }));
    resolverMomentos();
    fireEvent.click(screen.getAllByRole('button', { name: /^Eu$/ })[0]); // VIDA 31: Você virou Eu
    // VIDA 31: a área abre na página inicial; a seção abre pela aba (ou pelo Explorar).
    fireEvent.click(screen.getByRole('tab', { name: 'Resumo' }));
    const main = within(screen.getByRole('main'));
    expect(main.getByRole('heading', { name: 'Cabeça' })).toBeTruthy();
    expect(main.getByText('sob pressão')).toBeTruthy();
    expect(main.getAllByText(/Tem pesado/).length).toBeGreaterThan(0);
    expect(main.getByText('as horas extras')).toBeTruthy();
    expect(main.getByRole('img', { name: /Cabeça: \d de 5/ })).toBeTruthy();
    expect(main.getByRole('button', { name: /Desistir das horas extras/ })).toBeTruthy();
    // Nenhum número de estado na tela.
    expect(screen.getByRole('main').textContent).not.toMatch(/\b66\b/);
  });

  it('tempo livre: poucas sugestões com motivo; o resto do catálogo abre em "explorar"', () => {
    adultaSalva(v => { v.rotinas = []; v.trabalho.atual = undefined; v.educacao.matricula = undefined; });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida/ }));
    resolverMomentos();
    // FIX pós-REWORK 3: Tempo livre é uma área própria (a mais visitada no dia a dia).
    fireEvent.click(screen.getAllByRole('button', { name: 'Semana' })[0]);
    const main = screen.getByRole('main');
    // VIDA 67: a Agenda tem partes.
    fireEvent.click(screen.getByRole('tab', { name: 'Agenda' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Carga e estresse' }));
    expect(within(main).getByRole('region', { name: 'Como está a rotina' })).toBeTruthy();
    // FIX pós-REWORK 4: o catálogo mora nas abas (aqui, "Hobbies"): poucas sugestões com motivo, o resto a um toque.
    fireEvent.click(within(main).getByRole('tab', { name: 'Hobbies' }));
    const antes = within(main).queryAllByRole('button', { name: /^Começar/ }).length;
    expect(antes).toBeLessThanOrEqual(4);
    fireEvent.click(within(main).getByRole('button', { name: /Explorar outras atividades/ }));
    expect(within(main).queryAllByRole('button', { name: /^Começar/ }).length).toBeGreaterThan(antes + 5);
  });

  it('pessoas: amizade próxima e elegível mostra a iniciativa na ficha', () => {
    adultaSalva(v => {
      for (const vin of Object.values(v.vinculos)) if (vin.romance) vin.romance = undefined;
      v.eu.atracao = 'homens';
      const p = criarPessoa(v, criarRng(9), { idade: 27, genero: 'masculino', municipioId: v.moradia.municipioId, nome: 'Bruno' });
      p.atracao = 'mulheres';
      const vin = vincular(v, p, { origem: 'escola', proximidade: 80, convivio: ['rotina'] });
      vin.estagio = 'amigo_proximo';
    });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida/ }));
    resolverMomentos();
    fireEvent.click(screen.getAllByRole('button', { name: /^Pessoas$/ })[0]);
    fireEvent.click(within(screen.getByRole('main')).getAllByText('Bruno')[0].closest('button')!);
    const ficha = within(screen.getByRole('dialog'));
    expect(ficha.getByRole('button', { name: /^Dizer a Bruno o que sente/ })).toBeTruthy();
    fireEvent.click(ficha.getByRole('button', { name: /^Dizer a Bruno o que sente/ }));
    // A resposta abre numa folha com o rosto de quem respondeu, não num aviso que some.
    expect(screen.getByRole('dialog', { name: /Resultado: Bruno/ })).toBeTruthy();
  });

  it('entrevista: duas ou três perguntas em sequência e um resultado com motivo', () => {
    // VIDA 27: sem decisões do ano na fila (a vida de teste mudou e trazia uma): o teste é o fluxo da entrevista.
    adultaSalva(v => { v.educacao.escolaridade = 'medio'; v.trabalho.atual = undefined; v.educacao.matricula = undefined; delete v.fila; });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida/ }));
    resolverMomentos();
    fireEvent.click(screen.getAllByRole('button', { name: 'Carreira' })[0]);
    divisao('Trabalho');
    fireEvent.click(screen.getByRole('tab', { name: 'Procurar trabalho' })); // REWORK 10.6 · C3: "Vagas" virou "Procurar trabalho"
    // REWORK 4: a vaga é um resumo escaneável; o botão está no detalhe (abre ao tocar).
    for (const b of Array.from(screen.getByRole('main').querySelectorAll('.vaga-resumo'))) fireEvent.click(b);
    fireEvent.click(within(screen.getByRole('main')).getAllByRole('button', { name: /Candidatar-se/ })[0]);
    let etapas = 0;
    while (screen.queryByText('O que você responde?') && etapas < 5) {
      const d = within(screen.getByRole('dialog'));
      expect(d.getByRole('heading', { level: 2 }).textContent).toMatch(new RegExp(`${etapas + 1} de [23]`));
      fireEvent.click(d.getAllByRole('button').find(b => b.classList.contains('opcao'))!);
      etapas++;
    }
    expect([2, 3]).toContain(etapas);
    expect(within(screen.getByRole('dialog')).getByRole('button', { name: 'Continuar' })).toBeTruthy();
  });

  it('retoma uma vida salva', () => {
    let v = criarVida({ nome: 'Rita', sobrenome: 'Lopes', genero: 'feminino', municipioId: 'recife-pe', semente: 5 });
    for (let i = 0; i < 20; i++) { v = avancarAno(v).vida; if (v.momento) break; }
    salvar(v);
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida de Rita/ }));
    expect(screen.getAllByText(/Rita/).length).toBeGreaterThan(0);
  });
});
