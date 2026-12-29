/**
 * VIDA 76 · AS CONQUISTAS (dados). Cinquenta coisas que uma vida pode ter, e a peça que cada uma libera. Folha sem motor: a
 * tela inicial lê daqui antes de o jogo carregar. A conferência mora em `v76/conquistas76`; o que já foi conquistado fica
 * nas estatísticas do aparelho (vale para todas as vidas).
 *
 * Liberar não é ganhar: em cada vida, a peça ainda precisa ser comprada (ou tatuada). Nada do que já era livre ficou preso.
 */
export type Grupo76 = 'vidas' | 'idade' | 'afeto' | 'caminho' | 'dinheiro' | 'gloria' | 'mundo' | 'escondidas';
export const GRUPOS76: readonly { id: Grupo76; nome: string }[] = [
  { id: 'vidas', nome: 'Vidas' }, { id: 'idade', nome: 'Idade' }, { id: 'afeto', nome: 'Família e afeto' }, { id: 'caminho', nome: 'Estudo e trabalho' },
  { id: 'dinheiro', nome: 'Dinheiro' }, { id: 'gloria', nome: 'Glória' }, { id: 'mundo', nome: 'Mundo' }, { id: 'escondidas', nome: 'Escondidas' }
];

export type TipoPremio76 = 'roupa' | 'joia' | 'casa' | 'carro' | 'moto' | 'tatuagem';
export interface Premio76 { id: string; tipo: TipoPremio76; nome: string; oque: string }
export interface Conquista76 { id: string; grupo: Grupo76; nome: string; como: string; premio: Premio76 }

const c = (grupo: Grupo76, id: string, nome: string, como: string, tipo: TipoPremio76, peca: string, oque: string): Conquista76 => ({ id, grupo, nome, como, premio: { id: `cq76_${id}`, tipo, nome: peca, oque } });

export const CONQUISTAS76: readonly Conquista76[] = [
  c('vidas', 'primeira_vida', 'Primeiro choro', 'Comece a sua primeira vida', 'roupa', 'Camiseta Dia Um', 'Amarela, como o primeiro sol de alguém'),
  c('vidas', 'primeira_morte', 'Até aqui', 'Chegue ao fim de uma vida pela primeira vez', 'roupa', 'Sobretudo Fim de Tarde', 'Roxo de céu quando a luz vai embora'),
  c('vidas', 'segunda_vida', 'De novo', 'Comece outra vida depois da primeira', 'roupa', 'Tênis Segunda Volta', 'Um par para quem já conhece o caminho'),
  c('vidas', 'cinco_vidas', 'Cinco histórias', 'Viva cinco vidas até o fim', 'tatuagem', 'Cinco velas', 'Uma vela para cada história que acabou'),
  c('vidas', 'dez_vidas', 'Dez histórias', 'Viva dez vidas até o fim', 'casa', 'Estante das Dez Vidas', 'Dez lombadas, dez nomes, nenhuma igual'),
  c('vidas', 'quinhentos_anos', 'Quinhentos anos', 'Some 500 anos vividos em todas as suas vidas', 'casa', 'Relógio dos Cinco Séculos', 'Bate uma vez a cada cem anos. Dizem'),
  c('vidas', 'fora_do_brasil', 'Outro sotaque', 'Nasça fora do Brasil', 'roupa', 'Sacola de Outro Mapa', 'Veio dobrada na mala de alguém, com areia de outra praia no fundo'),
  c('vidas', 'outra_epoca', 'Outro calendário', 'Nasça em outra época', 'roupa', 'Suéter de Outra Época', 'O desenho veio de uma revista de tricô antiga'),

  c('idade', 'dezoito', 'De maior', 'Chegue aos 18 anos', 'roupa', 'Jaqueta da Maioridade', 'Jeans gasto, com um bolso só para as chaves'),
  c('idade', 'sessenta', 'Sessenta voltas', 'Chegue aos 60 anos', 'roupa', 'Camisa Sessenta Verões', 'Estampada, solta e sem pressa'),
  c('idade', 'oitenta', 'Oitenta voltas', 'Chegue aos 80 anos', 'casa', 'Cadeira de Balanço Oitenta', 'Range no mesmo ponto, e ninguém conserta'),
  c('idade', 'cem', 'Cem anos', 'Chegue aos 100 anos', 'casa', 'Poltrona dos Cem Anos', 'Funda, vermelha, com um braço mais gasto que o outro'),
  c('idade', 'cedo', 'Cedo demais', 'Termine uma vida antes dos 30', 'tatuagem', 'Vaga-lume', 'Um inseto pequeno com luz própria'),

  c('afeto', 'namoro', 'Alguém', 'Comece o primeiro namoro', 'joia', 'Pulseira do Primeiro Namoro', 'Fio vermelho com um nó que não sai'),
  c('afeto', 'casar', 'Sim', 'Case com alguém', 'joia', 'Anel de Duas Pedras', 'Verde de um lado, dourado do outro'),
  c('afeto', 'filho', 'Colo cheio', 'Tenha um filho ou uma filha', 'casa', 'Móbile dos Planetas', 'Gira devagar em cima de quem dorme'),
  c('afeto', 'adotar', 'Escolha', 'Adote uma criança', 'tatuagem', 'Dois fios, um laço', 'Começam longe um do outro e terminam juntos'),
  c('afeto', 'neto', 'Casa cheia de novo', 'Tenha um neto ou uma neta', 'roupa', 'Cardigã de Domingo', 'Tem bala no bolso. Sempre teve'),
  c('afeto', 'bodas', 'Bodas de ouro', 'Complete 50 anos de casamento', 'joia', 'Relógio das Bodas', 'Dourado, com o mostrador já meio amarelo'),
  c('afeto', 'amizade', 'Quarenta anos de conversa', 'Mantenha uma amizade por 40 anos', 'joia', 'Pulseira de Quarenta Anos', 'Quarenta contas, e a pessoa sabe de cada uma'),
  c('afeto', 'bicho', 'Até o fim', 'Cuide de um bicho até o último dia dele', 'tatuagem', 'Pata e estrela', 'A pegada embaixo, a estrela em cima'),

  c('caminho', 'primeiro_emprego', 'Primeiro salário', 'Consiga o primeiro emprego', 'roupa', 'Bolsa do Primeiro Salário', 'Cabe a marmita, o crachá e o casaco'),
  c('caminho', 'faculdade', 'Capelo no alto', 'Termine uma faculdade', 'roupa', 'Blazer da Formatura', 'Azul fundo, para a foto e para as entrevistas'),
  c('caminho', 'doutorado', 'Pode chamar de doutor', 'Termine um doutorado', 'roupa', 'Casaco da Banca', 'Comprido, preto e sério, com quatro anos de tese nos bolsos'),
  c('caminho', 'intercambio', 'Dois fusos', 'Faça um intercâmbio', 'roupa', 'Corta-vento Dois Fusos', 'Uma cor para a hora de lá, outra para a de cá'),
  c('caminho', 'topo', 'Último andar', 'Chegue ao topo de uma carreira', 'roupa', 'Terno Último Andar', 'Verde quase preto, trespassado, com lapela de bico'),
  c('caminho', 'empresa', 'Portas abertas', 'Abra uma empresa ou um negócio seu', 'roupa', 'Macacão Portas Abertas', 'Para pintar a parede de manhã e atender à tarde'),
  c('caminho', 'empresa_vinte', 'Vinte anos de balcão', 'Mantenha uma empresa por 20 anos', 'casa', 'Letreiro Vinte Anos', 'O neon da porta, que foi morar na sala'),
  c('caminho', 'aposentar', 'Segunda-feira livre', 'Aposente-se', 'roupa', 'Chinelo Segunda-Feira', 'Para usar na hora em que os outros batem ponto'),

  c('dinheiro', 'casa_propria', 'A chave é sua', 'Tenha uma casa própria', 'casa', 'Porta-Chaves Casa Minha', 'Quatro ganchos e um telhado'),
  c('dinheiro', 'primeiro_carro', 'Primeira marcha', 'Tenha o primeiro carro', 'carro', 'Buggy Primeira Marcha', 'Sem teto, sem porta e sem juízo'),
  c('dinheiro', 'milhao', 'Sete dígitos', 'Junte 1 milhão', 'joia', 'Corrente Sete Dígitos', 'Sete elos maiores, contados'),
  c('dinheiro', 'cem_milhoes', 'Nove dígitos', 'Junte 100 milhões', 'carro', 'Cupê Meia-Noite', 'Baixo, comprido e escuro, com um fio de ouro na lateral'),
  c('dinheiro', 'nome_limpo', 'Nome limpo', 'Saia do cadastro de devedores', 'roupa', 'Camisa Nome Limpo', 'Branca, passada, sem uma dobra'),
  c('dinheiro', 'virada', 'De onde eu vim', 'Nasça sem nada e junte 1 milhão', 'roupa', 'Sapato do Caminho', 'Bonito por cima, gasto na sola'),

  c('gloria', 'medalha', 'Pódio', 'Ganhe uma medalha olímpica', 'roupa', 'Agasalho do Pódio', 'Com as listras de quem subiu no degrau'),
  c('gloria', 'mundial', 'O mundo inteiro viu', 'Ganhe um título mundial', 'roupa', 'Camisa da Final', 'A de reserva, que ficou no fundo da mala'),
  c('gloria', 'filme', 'Ação', 'Dirija um filme', 'roupa', 'Jaqueta de Set', 'Muitos bolsos e o nome da equipe nas costas'),
  c('gloria', 'obra', 'Assinado', 'Publique um livro ou lance um disco', 'tatuagem', 'Pena e vinil', 'A pena no lugar da agulha'),
  c('gloria', 'fama', 'Todo mundo conhece', 'Fique famoso no país inteiro', 'roupa', 'Vestido Tapete Vermelho', 'A cauda chega depois de você'),
  c('gloria', 'presidente', 'A faixa', 'Governe um país', 'carro', 'Conversível da Posse', 'Preto, comprido, feito para andar devagar'),
  c('gloria', 'espaco', 'Lá de cima', 'Vá ao espaço', 'roupa', 'Jaqueta Órbita', 'Branca, com a barra laranja'),

  c('mundo', 'cinco_paises', 'Cinco carimbos', 'Conheça 5 países além do seu', 'roupa', 'Pochete Cinco Carimbos', 'O passaporte fica na frente, onde a mão alcança'),
  c('mundo', 'vinte_paises', 'Vinte carimbos', 'Conheça 20 países além do seu', 'tatuagem', 'Globo costurado', 'O mundo com uma linha de pontos dando a volta'),
  c('mundo', 'morar_fora', 'Duas terras', 'Vá morar em outro país', 'roupa', 'Casaco Duas Terras', 'Metade da lã é de lá'),
  c('mundo', 'pandemia', 'Janela acesa', 'Atravesse uma pandemia', 'tatuagem', 'Janela acesa', 'Uma janela com luz, vista da rua vazia'),

  c('escondidas', 'depois_da_prisao', 'O portão ficou para trás', 'Passe 5 anos sem crime depois de sair da prisão', 'roupa', 'Botina Porta Aberta', 'De andar para frente'),
  c('escondidas', 'reerguer', 'Colado com ouro', 'Perca tudo e junte de novo', 'tatuagem', 'Vaso colado com ouro', 'As rachaduras são a parte mais bonita'),
  c('escondidas', 'um_desafio', 'Desafio aceito', 'Cumpra uma Vida Desafio', 'moto', 'Moto Vira-Página', 'Verde, baixa, com o tanque pintado à mão'),
  c('escondidas', 'todos_desafios', 'Nenhum ficou de fora', 'Cumpra todas as Vidas Desafio', 'joia', 'Relógio de Dezesseis Voltas', 'Uma marca no mostrador para cada desafio')
];

export const conquista76 = (id: string): Conquista76 | undefined => CONQUISTAS76.find(x => x.id === id);
const POR_PREMIO = new Map(CONQUISTAS76.map(x => [x.premio.id, x]));
export const conquistaDoPremio76 = (peca: string): Conquista76 | undefined => POR_PREMIO.get(peca);
export const ehPremio76 = (id: string | undefined): boolean => !!id && POR_PREMIO.has(id);
export const LOJA_DO_PREMIO76: Record<TipoPremio76, string> = { roupa: 'nas lojas de roupa, calçado e bolsa', joia: 'nas joalherias', casa: 'nas lojas de casa', carro: 'na concessionária', moto: 'na loja de motos', tatuagem: 'no estúdio de tatuagem' };

/** O que o aparelho guarda de cada conquista: de quem foi a vida e com que idade (sem isso: veio das vidas passadas). */
export interface Feita76 { quem?: string; idade?: number }
export type Conquistadas76 = Record<string, Feita76>;
export function conquistadasValidas76(x: unknown): Conquistadas76 | undefined {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return undefined;
  const o: Conquistadas76 = {};
  for (const { id } of CONQUISTAS76) {
    const f = (x as Record<string, unknown>)[id] as Feita76 | undefined;
    if (!f || typeof f !== 'object') continue;
    o[id] = { ...(typeof f.quem === 'string' ? { quem: f.quem.slice(0, 40) } : {}), ...(typeof f.idade === 'number' && Number.isFinite(f.idade) ? { idade: Math.max(0, Math.min(200, Math.floor(f.idade))) } : {}) };
  }
  return Object.keys(o).length ? o : undefined;
}
/** As peças que as conquistas de agora liberam. */
export const premiosDe76 = (x: Conquistadas76 | undefined): string[] => CONQUISTAS76.filter(k => x?.[k.id]).map(k => k.premio.id);
