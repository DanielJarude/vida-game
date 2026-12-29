// @vitest-environment jsdom
/**
 * REWORK 3 — a navegação: seis áreas estáveis e o teste mental "eu quero
 * fazer X, onde começo?". Cada intenção do mapa (`ui/navegacao`) é seguida
 * por cliques de verdade, e o destino precisa mostrar o que promete.
 */
import { SEGMENTOS } from '../../motor/sistemas/lojas';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { CORTES } from '../../motor/dados/estilo';
import { App, precarregar } from '../App';
import { criarRng } from '../../motor/rng';
import { criarVida } from '../../motor/criacao';
import { avancarAno } from '../../motor/ano';
import { salvar } from '../../motor/save';
import { contratar } from '../../motor/sistemas/trabalho';
import { ocupacao } from '../../motor/dados/ocupacoes';
import type { Vida } from '../../motor/tipos';
import { ROTULO_DA_PARTE67, AREAS, AREAS_DA_BARRA, DIVISOES_CAMINHOS, MAPA_DE_INTENCOES, PARTES_DA_DIVISAO, SECOES_TEMPO, SECOES_VIDA, rotuloDoLugar, type Lugar } from '../navegacao';
import { Estudos } from '../jogo/Estudos';
import { Voce } from '../jogo/Voce';
import { VidaConcreta } from '../jogo/VidaConcreta';
import { Lugar as LugarDaCidade } from '../jogo/material/Lugares';
import type { Acao } from '../../motor/acoes';
import { instituicaoAtual } from '../../motor/sistemas/formacao';

beforeAll(async () => { await precarregar(); });
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = () => {};
  window.confirm = () => true;
  const r = criarRng(20260929);
  vi.spyOn(Math, 'random').mockImplementation(() => r.next());
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function vida(idade: number, ajuste: (v: Vida) => void = () => {}): Vida {
  let v = criarVida({ nome: 'Rita', sobrenome: 'Lopes', genero: 'feminino', municipioId: 'recife-pe', semente: 5 });
  // Um segundo assunto no mesmo ano para o relógio até ser respondido: vive de novo até o ano andar.
  for (const fim = v.t + idade * 12; v.t < fim && !v.morte;) { v = avancarAno(v).vida; v.momento = null; v.caminhos.pendente = undefined; }
  v.caminhos.processo = undefined;
  ajuste(v);
  return v;
}
function abrirJogo(v: Vida): void {
  salvar(v);
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Continuar/ }));
}
function ir(l: Lugar): void {
  const a = AREAS.find(x => x.id === l.area)!;
  fireEvent.click(screen.getAllByRole('button', { name: a.rotulo })[0]);
  // VIDA 31: Eu e Pessoas abrem na página inicial; a parte do destino abre pela aba.
  if (l.area === 'voce') fireEvent.click(screen.getByRole('tab', { name: new RegExp(`^${({ resumo: 'Resumo', saude: 'Saúde', habilidades: 'Habilidades', aparencia: 'Aparência', gostos: 'Gostos e cultura', objetivos: 'Objetivos', fama: 'Fama', mundo: 'No mundo' } as const)[l.voce ?? 'resumo']}\\d*$`) }));
  if (l.area === 'pessoas') fireEvent.click(screen.getByRole('tab', { name: /^Meu círculo/ }));
  if (l.secao) fireEvent.click(screen.getByRole('tab', { name: SECOES_VIDA.find(s => s.id === l.secao)!.rotulo }));
  // HOTFIX 11.5.1: Compras tem segmentos — o destino que pede um (Veículos, Serviços) é o clique no segmento.
  if (l.segmento) fireEvent.click(within(document.querySelector('.compras__segmentos') as HTMLElement).getByRole('button', { name: SEGMENTOS.find(s => s.id === l.segmento)!.nome }));
  // FIX pós-REWORK 4: as abas de Tempo livre (REWORK 9: Semana).
  if (l.aba) fireEvent.click(screen.getByRole('tab', { name: SECOES_TEMPO.find(s => s.id === l.aba)!.rotulo }));
  // REWORK 9.6: Carreira → a divisão → a parte. VIDA 67: as outras divisões, a Agenda, a Casa e Torcida e clubes também têm partes.
  if (l.divisao) fireEvent.click(within(screen.getByRole('navigation', { name: 'Divisões de Carreira' })).getByRole('button', { name: DIVISOES_CAMINHOS.find(d => d.id === l.divisao)!.rotulo }));
  if (l.parte && (l.divisao === 'estudos' || l.divisao === 'trabalho')) fireEvent.click(screen.getByRole('tab', { name: PARTES_DA_DIVISAO[l.divisao].find(s => s.id === l.parte)!.rotulo }));
  // VIDA 70: a Biografia também tem partes (Ano a ano, Suas escolhas, Conquistas).
  if (l.historia === 'biografia') fireEvent.click(screen.getByRole('tab', { name: 'Biografia' }));
  // VIDA 71: no trabalho com tela própria, o emprego e o dia a dia são partes; nos outros, a página é uma só.
  if (l.sub === 'dia' || l.sub === 'emprego') { const t = screen.queryByRole('tab', { name: l.sub === 'dia' ? /^Dia a dia/ : /^O (emprego|ofício)/ }); if (t) fireEvent.click(t); }
  else if (l.sub) fireEvent.click(screen.getByRole('tab', { name: ROTULO_DA_PARTE67[l.sub] }));
}
/** O que está À VISTA no destino: em Carreira, o cabeçalho e a aba aberta (as outras ficam no documento, escondidas). */
function visivel(l: Lugar): string {
  const main = document.querySelector('main')!;
  if (l.area !== 'caminhos') return main.textContent ?? '';
  return `${main.querySelector('.folio--caminhos')?.textContent ?? ''} ${main.querySelector('.caminhos__painel--ativo')?.textContent ?? ''}`;
}
const adulta = (v: Vida) => {
  v.trabalho.atual = undefined;
  contratar(v, criarRng(2), ocupacao('assistente_adm'));
  v.financas.conta = 40000; v.financas.negativado = false;
};

// VIDA 31: História virou Hoje e Você virou Eu — as seis áreas continuam no mesmo lugar.
describe('os lugares da barra são estáveis (não mudam de lugar com a idade) — REWORK 9 / VIDA 31', () => {
  for (const idade of [5, 15, 32]) {
    it(`aos ${idade}: Hoje, Eu, Pessoas, Carreira, Semana, Dinheiro e lugares — e nada de "Formação", "Trabalho", "Casa" ou "Cidade" no topo`, () => {
      abrirJogo(vida(idade, idade >= 18 ? adulta : undefined));
      const navs = screen.getAllByRole('navigation', { name: 'Áreas' });
      expect(navs.length).toBe(2); // o topo (desktop) e a barra (celular): a mesma estrutura
      for (const nav of navs) {
        const nomes = within(nav).getAllByRole('button').map(b => b.getAttribute('aria-label') ?? b.textContent);
        // VIDA 58: no topo, o nome inteiro; na barra do celular, o nome curto.
        expect(nomes).toEqual(nav === navs[0] ? ['Hoje', 'Eu', 'Pessoas', 'Carreira', 'Semana', 'Dinheiro e lugares'] : ['Hoje', 'Eu', 'Pessoas', 'Carreira', 'Semana', 'Dinheiro']);
      }
      for (const a of AREAS_DA_BARRA) expect(screen.getAllByRole('button', { name: a.rotulo }).length).toBeGreaterThan(0);
      for (const velho of ['Casa', 'Cidade', 'Estudos', 'Formação', 'Trabalho', 'Tempo livre', 'Linha da Vida']) expect(within(navs[0]).queryByRole('button', { name: velho })).toBeNull();
      // A barra do celular foi desenhada para seis (layout responsivo estrutural).
      expect(document.querySelector('.barra.barra--6')).toBeTruthy();
    });
  }

  it('criança: em Carreira, os estudos vêm primeiro — e o trabalho explica (quem sustenta a casa, quando vira possibilidade)', () => {
    abrirJogo(vida(8));
    ir({ area: 'caminhos' });
    // REWORK 9.6: a página inicial põe as entradas na ordem da fase da vida (nenhuma some).
    // VIDA 68: as entradas são as abas do alto.
    const entradas = within(screen.getByRole('navigation', { name: 'Divisões de Carreira' })).getAllByRole('button').map(b => b.textContent).filter(x => x !== 'Todas');
    expect(entradas.slice(0, 2)).toEqual(['Início', 'Estudos']);
    // VIDA 31: o Explorar da Minha Trajetória lista as quatro divisões da fase e, por último, os Caminhos de carreira.
    expect(entradas).toHaveLength(6);
    expect(entradas[5]).toBe('Caminhos de carreira');
    ir({ area: 'caminhos', divisao: 'trabalho', parte: 'agora' });
    expect(screen.getByText(/Quem sustenta a casa/)).toBeTruthy();
    expect(screen.getByText(/Antes dos 14 anos, trabalhar é proibido/)).toBeTruthy();
  });
});

describe('"eu quero fazer X — onde começo?" (o mapa de intenções, com cliques de verdade)', () => {
  const esperado: Record<string, RegExp> = {
    estudar: /Formação/, atividade_escolar: /O que dá para fazer aqui|Sem estudar agora|caminhos possíveis/, faculdade: /Cursos|cursos|Ao seu alcance|Explorar formações/,
    falar_mae: /Família/, namoro: /Conhecer alguém/, emprego: /Procurar trabalho|Vagas/, negocio: /Procurar trabalho/,
    futebol: /Cuidar de si|Esporte|Corpo/, estilo_luta: /Cuidar de si|Esporte|Corpo/, carro: /Concessionária/,
    // FIX pós-REWORK 4: as intenções novas (e as que não tinham o que conferir) levam a um lugar que mostra o que promete.
    hobby: /Explorar outras atividades|Arte|Leitura/, sair: /Com quem|Sair e ver gente/, estresse: /O que está pesando/, viajar: /Viagens e experiências/,
    rede: /Criar uma conta no Instagram|Instagram/, fazer_junto: /Família|Amigos|Perto|Gente da sua vida/, agir_trabalho: /No dia a dia do trabalho|O que dá para fazer agora/, usar_carro: /Nada seu ainda|Seu veículo|Seus veículos/, pertences: /Nada seu ainda|Para usar|Pertences/, casa: /Procurar (um|outro) lugar/, onde_moro: /Quem paga a casa/,
    romance_amigo: /Família|Amigos|Perto|Gente da sua vida/, cirurgia: /Clínica de cirurgia plástica/,
    mudar_cidade: /Mudar de cidade/, mudar_pais: /Mudar de país/, custo_de_vida: /Aqui a moeda é/, nacionalidade: /No mundo/, dinheiro: /A família/, cabelo: /Aparência e estilo/, saude: /Cabeça|Saúde/, historia: /Os últimos anos/, // VIDA 31: a História virou o Hoje (os últimos anos e a biografia inteira estão nele)
    // REWORK 7: os testes de intenção do playtest.
    sair_amigo: /Família|Amigos|Perto|Gente da sua vida/, violao: /Tocar um instrumento|Explorar outras atividades/, condicionamento: /Academia|Correr ou caminhar|Cuidar de si/,
    praticas: /O que você pratica/, carreira: /Por onde você passou|Ainda não há história|Sua formação/, quanto_ganho: /O mês|Entra|entra/, em_casa: /O que há em casa|Quem mora com você|Quem paga a casa/,
    historico_escolar: /Sua formação|Sua história na formação|Ensino médio|ensino médio/, familia_aconteceu: /Família/,
    // REWORK 7.5: as intenções das interfaces do cotidiano.
    agenda: /A agenda da semana/, dedicacao: /A agenda da semana/, celular: /Tela inicial|Instagram/, homenagear: /Em memória|Quem se foi|Família/,
    // VIDA 31: 'aparencia' (o Menu, no alto) e 'historia' levam ao Hoje — a antiga História.
    agradecer: /Família|Amigos|Perto|Gente da sua vida/, triste: /pesa|Cabeça|Como você está/, aparencia: /Hoje/, profissional: /em escritório/,
    // REWORK 9.6: as divisões de Carreira.
    // REWORK 10: as apostas (o pacote dos jogos chega sob demanda — o teste vê a tela ou o "carregando" dela).
    apostar: /Loteria|Carregando/,
    concurso: /Concursos|Carreiras públicas/, carreira_esporte: /Esporte: como cada um começa/, boletim: /Boletim|O ano letivo|Ainda não há o que medir/,
    // VIDA 26.1: as intenções novas (esporte, e-sports, pistas, o depois, o corpo, os caminhos de carreira).
    caminhos_carreira: /Caminhos de carreira/, base_esporte: /Esporte: como cada um começa/, formacao_atleta: /Esporte: como cada um começa/,
    esports: /E-sports/, kart: /Automobilismo|E-sports/, pos_carreira: /Procurar trabalho|Vagas|vagas/, videogame: /Hobbies|videogame/i, corpo_capacidades: /Aparência|Corpo/,
    // VIDA 52 · menus: o que chegou da VIDA 40 em diante.
    temporada: /No dia a dia do trabalho|O que dá para fazer agora|A sua situação agora|Procurar outro caminho|O que já fiz/, tecnico: /No dia a dia do trabalho|O que dá para fazer agora|A sua situação agora|Procurar outro caminho|O que já fiz/,
    arte_carreira: /No dia a dia do trabalho|O que dá para fazer agora|A sua situação agora|Procurar outro caminho|O que já fiz/, oficio: /em escritório/,
    dono_clube: /Patrimônio|Empresas|Nada seu ainda/, socio_clube: /Patrimônio|Empresas|Nada seu ainda/, empresa: /Patrimônio|Empresas|Nada seu ainda/,
    torcida: /Torcida organizada/, clube_tiro: /Clube de tiro e caça/,
    espiao: /Concursos|Carreiras públicas/, farda: /Concursos|Carreiras públicas/, politica_mandato: /A política: como começa/,
    casar: /Família|Amigos|Perto|Gente da sua vida/, criar_filho: /Família|Amigos|Perto|Gente da sua vida/, faculdade_viva: /Formação/,
    velhice: /pesa|Cabeça|Como você está/, vicios: /Cuidar de si|Esporte|Corpo/, tatuagem: /Aparência e estilo|Aparência/, ajudar_cidade: /Com quem|Sair e ver gente/,
    // VIDA 52 · auditoria dos menus.
    cnh: /Concessionária/, pet: /Clínica de cirurgia plástica|Serviços e bichos/, investir: /Clínica de cirurgia plástica|Serviços e bichos/, adotar_crianca: /Família|Amigos|Perto|Gente da sua vida/,
    religiao: /religios|fé/i, colecao: /Nada seu ainda|Para usar|Pertences|Patrimônio/, plano_saude: /A família/, processar: /A família/,
    pedir_aumento: /No dia a dia do trabalho|O que dá para fazer agora|A sua situação agora|Procurar outro caminho/, trancar: /Formação/,
    bico: /Hobbies|Explorar outras atividades|bico/i, passear: /Hobbies|Explorar outras atividades|passeio/i, carta: /Com quem|Sair e ver gente/, trajeto: /A agenda da semana/,
    mobiliar: /O que há em casa|Quem mora com você|Quem paga a casa/, cavalo: /Campo|Carregando/, gostos: /Gostos e cultura/, objetivo: /Objetivos/,
    // VIDA 70.
    dividir_casa: /O que há em casa|Quem mora com você|Quem paga a casa/, funcionarios: /O que há em casa|Quem mora com você|Quem paga a casa/, grande_viagem: /grande viagem|Carregando/i, brincar: /Hobbies/,
    festa: /Família|Amigos|Perto|Gente da sua vida/, album_familia: /Álbum da família/, origem: /Família|Amigos|Perto|Gente da sua vida/, lista_vida: /Objetivos/, autobiografia: /Diário/, memoria: /Corpo|Saúde/,
    detetive: /Procurar trabalho|Vagas|vagas/, reality: /Arte|arte/,
    // VIDA 71.
    turma: /Hobbies/, intercambio: /Formação|Oportunidades/,
    // VIDA 57 · fase 3: os sistemas que a busca não achava.
    agencia: /Negócio próprio/, aposentadoria: /Por onde você passou|Para se aposentar/, sindicato: /O sindicato|em escritório/, reitoria: /No dia a dia do trabalho|O que dá para fazer agora|A sua situação agora|Procurar outro caminho/, hospital_direcao: /No dia a dia do trabalho|O que dá para fazer agora|A sua situação agora|Procurar outro caminho/,
    astronauta: /Procurar trabalho|Vagas|vagas/, fama: /No mundo|Fama|fama/, comprar: /Compras|Lojas|Concessionária|Loja/, garagem: /Garagem|Nada seu ainda|Patrimônio/, patrimonio: /A família|O dinheiro/,
    carnaval: /escola de samba/i, justica: /Concursos|Carreiras públicas/, cidade: /Mudar de cidade/, cartao: /Biografia|Hoje/, salvar: /Hoje/
  };
  it('cada intenção leva a um lugar que mostra o que promete (adulta de 30)', async () => {
    const v = vida(30, x => { adulta(x); x.moradia = { tipo: 'aluguel', municipioId: x.moradia.municipioId, modeloId: 'apto_1q', aluguel: 1300, padrao: 3, tInicio: x.t }; for (const vin of Object.values(x.vinculos)) vin.convivio = vin.convivio.filter(c => c !== 'casa'); });
    abrirJogo(v);
    // VIDA 71: a tela do trabalho longo chega num pacote à parte.
    ir({ area: 'caminhos', divisao: 'trabalho', parte: 'agora' }); await screen.findByRole('tab', { name: /^O que já fiz/ }, { timeout: 60000 });
    for (const x of MAPA_DE_INTENCOES) {
      try { ir(x.lugar); } catch (e) { throw new Error(`${x.id}: ${(e as Error).message.slice(0, 200)}`); }
      expect(visivel(x.lugar), `${x.quero} → ${rotuloDoLugar(x.lugar)}`).toMatch(esperado[x.id]);
    }
  }, 400000);

  it('o menu mostra o mapa e leva até lá', () => {
    abrirJogo(vida(30, adulta));
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    const menu = screen.getByRole('dialog', { name: 'Menu' });
    expect(within(menu).getByText('Onde fica cada coisa')).toBeTruthy();
    // VIDA 26.1: a central mostra as ÁREAS primeiro; a ação mora na área dela (e a busca atravessa todas).
    fireEvent.click(within(menu).getByRole('button', { name: /Dinheiro e lugares/ }));
    fireEvent.click(within(menu).getByRole('button', { name: /Comprar carro, moto ou bicicleta/ }));
    expect(screen.queryByRole('dialog', { name: 'Menu' })).toBeNull();
    expect(screen.getByRole('tab', { name: 'Compras', selected: true })).toBeTruthy();
    expect(screen.getByText('Concessionária')).toBeTruthy();
  });

  it('os destinos antigos continuam chegando (o "Agora" leva o dinheiro para Dinheiro e lugares · Dinheiro)', () => {
    abrirJogo(vida(30, x => { adulta(x); x.financas.conta = -20000; }));
    const agora = document.querySelector('.agora');
    const btn = agora ? within(agora as HTMLElement).queryByRole('button', { name: /O dinheiro/ }) : null;
    if (btn) { fireEvent.click(btn); expect(screen.getByRole('tab', { name: 'Dinheiro', selected: true })).toBeTruthy(); }
  });
});

describe('Formação: o lugar, as pessoas, as atividades (ações parecem ações)', () => {
  it('na escola: nome da instituição, o que dá para fazer, "Entrar" liga a atividade do motor', () => {
    const v = vida(13);
    v.educacao.basica = { etapa: 'fundamental2', serie: 8, rede: 'publica', desempenho: 70, reprovacoes: 0 };
    const acoes: Acao[] = [];
    render(<main><Estudos vida={v} agir={a => { acoes.push(a); return true; }} irPara={() => {}} /></main>);
    const inst = instituicaoAtual(v)!;
    expect(screen.getByRole('heading', { name: inst.nome })).toBeTruthy();
    expect(screen.getByText('O que dá para fazer aqui')).toBeTruthy();
    const entrar = screen.getAllByRole('button', { name: 'Entrar' }).find(b => !(b as HTMLButtonElement).disabled)!;
    fireEvent.click(entrar);
    expect(acoes[0]).toMatchObject({ tipo: 'rotina', ativa: true });
  });
});

describe('Vida: moradia, dinheiro, compras, tempo, cidade — num lugar só', () => {
  // REWORK 7: para uma criança, Compras não é mais uma parede de lojas desabilitadas — é a casa de onde as coisas vêm
  // (quem compra, o que já é seu). As lojas continuam existindo e descobríveis: recolhidas, com a idade e o motivo.
  it('Compras para uma criança: primeiro a família; as lojas existem, recolhidas, com a idade e o motivo (não somem)', () => {
    const v = vida(9);
    render(<main><VidaConcreta vida={v} agir={() => true} secao="compras" irSecao={() => {}} irPara={() => {}} abrirPessoa={() => {}} /></main>);
    expect(screen.getByText('Quem compra as coisas')).toBeTruthy();
    expect(screen.getByText('O que já é seu')).toBeTruthy();
    expect(screen.queryAllByRole('button').filter(b => (b as HTMLButtonElement).disabled)).toEqual([]);
    fireEvent.click(screen.getByRole('button', { name: /Quando cada lugar se abre/ }));
    expect(screen.getByText('Imobiliária')).toBeTruthy();
    expect(screen.getByText(/Menor de idade não decide onde mora/)).toBeTruthy();
    expect(screen.getByText('aos 18')).toBeTruthy();
  });

  it('a ótica vende o que se usa no corpo; o luxo não promete fama', () => {
    const v = vida(30, adulta);
    render(<LugarDaCidade vida={v} agir={() => true} qual="estilo" aoFechar={() => {}} trocar={() => {}} />);
    const folha = screen.getByRole('dialog', { name: 'Ótica, roupas e acessórios' });
    expect(within(folha).getByText('Óculos escuros')).toBeTruthy();
    // Os balcões: a ótica, as roupas, a relojoaria e a joalheria (não uma prateleira só).
    fireEvent.click(within(folha).getByRole('tab', { name: 'Relógios e joias de usar' }));
    expect(within(folha).getByText(/Um anônimo com ele continua anônimo/)).toBeTruthy();
    expect(within(folha).getAllByRole('button', { name: 'Comprar' }).length).toBeGreaterThan(3);
  });

  it('Dinheiro mostra a família: como está a casa de lá, e o pedido quando há necessidade', () => {
    const v = vida(26, x => { adulta(x); x.moradia = { tipo: 'aluguel', municipioId: x.moradia.municipioId, modeloId: 'kitnet', aluguel: 900, padrao: 2, tInicio: x.t }; for (const vin of Object.values(x.vinculos)) vin.convivio = vin.convivio.filter(c => c !== 'casa'); x.financas.conta = -3000; });
    render(<main><VidaConcreta vida={v} agir={() => true} secao="dinheiro" irSecao={() => {}} irPara={() => {}} abrirPessoa={() => {}} /></main>);
    // VIDA 70: o Dinheiro vem em partes; a família é uma delas.
    fireEvent.click(screen.getByRole('tab', { name: 'A família' }));
    expect(screen.getByRole('heading', { name: 'A família' })).toBeTruthy();
    // VIDA 15: com a vida-base nova, pode haver mais de uma casa da família (pais separados) — basta haver a leitura.
    expect(screen.getAllByText(/A casa de/).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: /Pedir ajuda a .* para segurar uma emergência/ }).length).toBeGreaterThan(0);
  });
});

describe('Você: aparência e estilo (prévia, escolha, ação)', () => {
  it('mudar o corte mostra a prévia e manda a ação do motor', () => {
    const v = vida(20);
    const acoes: Acao[] = [];
    render(<main><Voce vida={v} agir={a => { acoes.push(a); return true; }} irPara={() => {}} abrirPessoa={() => {}} /></main>);
    expect(screen.getByRole('heading', { name: 'Aparência e estilo' })).toBeTruthy();
    // VIDA 40: o corte se escolhe vendo (a galeria com o próprio rosto em cada corte).
    // VIDA 59: Aparência abre na primeira categoria (Corpo); o corte mora em "Cabelo e rosto".
    fireEvent.click(screen.getByRole('tab', { name: 'Cabelo e rosto' }));
    // VIDA 75: os cortes vêm separados por comprimento.
    const grupo = screen.getByRole('radiogroup', { name: 'Corte' });
    const opcao = within(grupo).getAllByRole('radio').find(o => o.getAttribute('aria-checked') !== 'true')!;
    const outro = CORTES.find(c => c.nome === opcao.getAttribute('aria-label'))!.id;
    fireEvent.click(opcao);
    expect(screen.getByRole('img', { name: 'Como ficaria' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Mudar o visual' }));
    expect(acoes[0]).toMatchObject({ tipo: 'aparencia', mudanca: { cabelo: outro } });
  });
});

import { Retrato } from '../avatar/Retrato';
describe('o retrato desenha o estilo escolhido (e só ele)', () => {
  it('óculos, chapéu, roupa e cor de tinta mudam o desenho; sem escolha, o rosto é o mesmo de antes', () => {
    const base = { pele: 'p3', cabelo: 'curto', corCabelo: 'castanho', olhos: 'castanho' };
    const html = (vis: Record<string, unknown>) => { const { container } = render(<Retrato visual={vis as never} genero="feminino" idade={30} semente="x" />); const h = container.innerHTML; cleanup(); return h; };
    const puro = html(base);
    expect(html(base)).toBe(puro);
    for (const extra of [{ oculos: 'sol' }, { oculos: 'redondo' }, { chapeu: 'bone' }, { chapeu: 'gorro' }, { roupa: 'social' }, { corCabelo: 'azul' }]) expect(html({ ...base, ...extra })).not.toBe(puro);
  });
});
