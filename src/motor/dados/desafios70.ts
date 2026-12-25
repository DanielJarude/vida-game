/**
 * VIDA 70 · AS VIDAS DESAFIO (dados). Uma vida já no meio do caminho e uma coisa a cumprir. Folha sem motor: a tela
 * inicial lê daqui antes de o jogo carregar. A montagem mora em `v70/desafios70`; a conferência, em `sistemas/desafio70`.
 */
import type { Genero } from '../tipos';

export type DesafioId70 = 'primeira' | 'garagem' | 'zero' | 'herdeira' | 'recomeco' | 'ultima' | 'fazenda' | 'estrada';
export type PecaId70 = 'ex70_vagalume' | 'ex70_estereo' | 'ex70_cometa' | 'ex70_constelacao' | 'ex70_retalhos' | 'ex70_camisa10' | 'ex70_jatoba' | 'ex70_casinha';

export interface Desafio70 {
  id: DesafioId70; titulo: string; idade: number; situacao: string; objetivo: string; nivel: 'Fácil' | 'Médio' | 'Difícil';
  peca: PecaId70; comeca: string[]; dica: string;
  nome: string; sobrenome: string; genero: Genero; municipioId: string; onde: string; semente: number; classe: 'vulneravel' | 'trabalhadora' | 'media_baixa' | 'media' | 'alta';
}

export const DESAFIOS70: readonly Desafio70[] = [
  { id: 'primeira', titulo: 'A primeira da família', idade: 12, situacao: 'Ninguém em casa terminou a escola. A professora diz que você pode.', objetivo: 'Terminar uma faculdade antes dos 27', nivel: 'Médio', peca: 'ex70_vagalume',
    comeca: ['Família sem folga nenhuma', 'Escola pública', 'Cinco anos até o vestibular'], dica: 'Estudo, bolsa e auxílio ficam em Carreira · Estudos.', nome: 'Jandira', sobrenome: 'Queiroz', genero: 'feminino', municipioId: 'recife-pe', onde: 'Recife', semente: 7001, classe: 'vulneravel' },
  { id: 'garagem', titulo: 'A garagem', idade: 17, situacao: 'Uma guitarra emprestada e vizinhos que reclamam.', objetivo: 'Ser conhecido no país inteiro antes dos 32', nivel: 'Difícil', peca: 'ex70_estereo',
    comeca: ['Toca bem para a idade', 'R$ 600 na conta', 'Ninguém conhece você'], dica: 'A carreira artística fica em Carreira · Esporte, arte e fé.', nome: 'Caio', sobrenome: 'Bittencourt', genero: 'masculino', municipioId: 'porto-alegre-rs', onde: 'Porto Alegre', semente: 7002, classe: 'media_baixa' },
  { id: 'zero', titulo: 'Do zero', idade: 22, situacao: 'Uma mochila, R$ 300 e ninguém para ligar.', objetivo: 'Ter casa própria antes dos 35', nivel: 'Médio', peca: 'ex70_cometa',
    comeca: ['Sem parentes vivos', 'Um quarto alugado', 'Ensino médio completo'], dica: 'O primeiro emprego está em Carreira · Trabalho; a casa, em Dinheiro e lugares · Compras.', nome: 'Davi', sobrenome: 'Serrano', genero: 'masculino', municipioId: 'campinas-sp', onde: 'Campinas', semente: 7003, classe: 'trabalhadora' },
  { id: 'herdeira', titulo: 'A herdeira sem herança', idade: 26, situacao: 'A mansão é sua. As contas também.', objetivo: 'Manter a casa da família por oito anos', nivel: 'Médio', peca: 'ex70_constelacao',
    comeca: ['Uma mansão com três dívidas', 'Pais falecidos', 'Sem emprego'], dica: 'As dívidas ficam em Dinheiro e lugares · Patrimônio.', nome: 'Cecília', sobrenome: 'Vasconcelos', genero: 'feminino', municipioId: 'curitiba-pr', onde: 'Curitiba', semente: 7004, classe: 'alta' },
  { id: 'recomeco', titulo: 'O portão abriu', idade: 29, situacao: 'Seis anos sem liberdade. Sua filha tem sete.', objetivo: 'Dez anos sem crime e a filha por perto', nivel: 'Difícil', peca: 'ex70_retalhos',
    comeca: ['Ficha suja', 'A filha mora com a mãe dela', 'R$ 800 e um endereço emprestado'], dica: 'A filha está em Pessoas. O que aproxima é aparecer, ano após ano.', nome: 'Wesley', sobrenome: 'Damasceno', genero: 'masculino', municipioId: 'belo-horizonte-mg', onde: 'Belo Horizonte', semente: 7005, classe: 'trabalhadora' },
  { id: 'ultima', titulo: 'A última temporada', idade: 33, situacao: 'O joelho dói e o contrato acaba este ano.', objetivo: 'Ganhar um título antes de parar', nivel: 'Difícil', peca: 'ex70_camisa10',
    comeca: ['Atleta profissional de futebol', 'Joelho operado duas vezes', 'Começa no banco'], dica: 'A carreira está em Carreira · Trabalho, na parte Agora.', nome: 'Rogério', sobrenome: 'Pacheco', genero: 'masculino', municipioId: 'ribeirao-preto-sp', onde: 'Ribeirão Preto', semente: 16006, classe: 'trabalhadora' },
  { id: 'fazenda', titulo: 'A viúva da fazenda', idade: 41, situacao: 'Dois filhos, duzentas vacas e uma dívida no banco.', objetivo: 'Quitar a dívida em cinco anos sem perder a terra nem o gado', nivel: 'Difícil', peca: 'ex70_jatoba',
    comeca: ['Fazenda de gado funcionando', 'Uma dívida grande no banco', 'Dois filhos em casa'], dica: 'A terra fica em Dinheiro e lugares · Campo.', nome: 'Dalva', sobrenome: 'Moreira', genero: 'feminino', municipioId: 'uberaba-mg', onde: 'Uberaba', semente: 7007, classe: 'media' },
  { id: 'estrada', titulo: 'Sessenta e um e uma chave', idade: 61, situacao: 'Aposentadoria saiu ontem. O motor pegou hoje.', objetivo: 'Conhecer dez países antes dos 70', nivel: 'Fácil', peca: 'ex70_casinha',
    comeca: ['Aposentadoria e uma reserva', 'Um motorhome velho', 'Filhos preocupados'], dica: 'Viagens fica em Dinheiro e lugares. A grande viagem passa por vários países num ano só.', nome: 'Marta', sobrenome: 'Lacerda', genero: 'feminino', municipioId: 'florianopolis-sc', onde: 'Florianópolis', semente: 7008, classe: 'media' }
];
export const desafio70 = (id: string | undefined): Desafio70 | undefined => DESAFIOS70.find(d => d.id === id);
export const desafioDaPeca70 = (peca: string): Desafio70 | undefined => DESAFIOS70.find(d => d.peca === peca);

export interface Peca70 { id: PecaId70; tipo: 'carro' | 'roupa'; nome: string; oque: string; preco: number }
/** As peças que só um desafio cumprido libera. Liberar não é ganhar: em cada vida, a peça ainda precisa ser comprada. */
export const PECAS70: readonly Peca70[] = [
  { id: 'ex70_vagalume', tipo: 'roupa', nome: 'Tênis Vaga-lume', oque: 'A sola acende a cada passo', preco: 1900 },
  { id: 'ex70_estereo', tipo: 'carro', nome: 'Van Estéreo', oque: 'Dezesseis caixas de som na lateral', preco: 310000 },
  { id: 'ex70_cometa', tipo: 'carro', nome: 'Cometa 58', oque: 'Carro com cúpula de vidro', preco: 420000 },
  { id: 'ex70_constelacao', tipo: 'roupa', nome: 'Vestido Constelação', oque: 'Bordado com o céu de uma noite', preco: 28000 },
  { id: 'ex70_retalhos', tipo: 'roupa', nome: 'Jaqueta de Retalhos', oque: 'Cada pedaço veio de um lugar', preco: 3400 },
  { id: 'ex70_camisa10', tipo: 'roupa', nome: 'Jaqueta Camisa 10', oque: 'Dourada, com o número no peito', preco: 8900 },
  { id: 'ex70_jatoba', tipo: 'carro', nome: 'Caminhonete Jatobá', oque: 'Carroceria de madeira feita à mão', preco: 260000 },
  { id: 'ex70_casinha', tipo: 'carro', nome: 'Casinha sobre Rodas', oque: 'Com chaminé e horta no teto', preco: 380000 }
];
export const peca70 = (id: string): Peca70 | undefined => PECAS70.find(p => p.id === id);
export const ehPeca70 = (id: string | undefined): boolean => !!id && PECAS70.some(p => p.id === id);
export const pecasValidas70 = (xs: unknown): string[] => (Array.isArray(xs) ? [...new Set(xs.filter((x): x is string => typeof x === 'string' && ehPeca70(x)))] : []);
